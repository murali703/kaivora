from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
import hashlib
import hmac
import json
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker

from app.core.config import settings
from app.core.database import Base, get_db
from app.core.security import hash_password
from app.main import app
from app.models.engagement import AuditLog
from app.models.service import Service, ServiceCategory
from app.models.user import AdminUser, User
from tests.test_auth_and_rbac import login_via_otp


def test_security_rbac_privacy_and_validation(client):
    # 1. Unauthenticated access rejected
    assert client.get("/api/v1/admin/overview").status_code == 401
    assert client.get("/api/v1/workers/requests").status_code == 401

    # 2. Tampered JWT rejected
    bad_headers = {"Authorization": "Bearer invalid.jwt.token"}
    assert client.get("/api/v1/admin/overview", headers=bad_headers).status_code == 401

    # 3. Customer A cannot read Customer B's booking or access worker/admin routes
    cust_a = login_via_otp(client, "9842156789", "customer", "Arun Prakash")
    cust_b = login_via_otp(client, "9842156790", "customer", "Priya V")
    headers_a = {"Authorization": f"Bearer {cust_a['access_token']}"}
    headers_b = {"Authorization": f"Bearer {cust_b['access_token']}"}

    assert client.get("/api/v1/admin/overview", headers=headers_a).status_code == 403
    assert client.get("/api/v1/workers/requests", headers=headers_a).status_code == 403

    addr_a = client.post(
        "/api/v1/bookings/addresses",
        headers=headers_a,
        json={"label": "Home", "line1": "42, Nehru Street", "area": "RS Puram", "pincode": "641002"},
    ).json()["id"]

    bkg_a = client.post(
        "/api/v1/bookings",
        headers=headers_a,
        json={
            "service_id": "svc-01",
            "address_id": addr_a,
            "booking_type": "scheduled",
            "scheduled_at": (datetime.now(timezone.utc) + timedelta(days=1)).isoformat(),
            "problem_description": "Scheduled inspection of ceiling fan wiring.",
        },
    ).json()

    assert client.get(f"/api/v1/bookings/{bkg_a['id']}", headers=headers_b).status_code == 403

    # 4. Unassigned worker cannot push live location to a customer booking (privacy enforcement)
    w_unassigned = login_via_otp(client, "9876543299", "worker", "Other Worker")
    w_headers = {"Authorization": f"Bearer {w_unassigned['access_token']}"}
    loc_denied = client.post(
        f"/api/v1/integrations/bookings/{bkg_a['id']}/location",
        headers=w_headers,
        json={"latitude": 11.0168, "longitude": 76.9558},
    )
    assert loc_denied.status_code == 403

    # 5. Invalid status transition rejected
    invalid_transition = client.patch(
        f"/api/v1/bookings/{bkg_a['id']}/status",
        headers=headers_a,
        json={"to_status": "paid"},
    )
    assert invalid_transition.status_code == 400

    # 6. Oversized upload (> 5MB) rejected
    oversized = client.post(
        "/api/v1/integrations/storage/upload",
        headers=headers_a,
        data={"folder": "bookings"},
        files={"file": ("huge.bin", b"x" * (5 * 1024 * 1024 + 10), "application/octet-stream")},
    )
    assert oversized.status_code == 413


def test_admin_configurable_commission_and_audit_log(client, db_session, monkeypatch):
    monkeypatch.setattr(settings, "RAZORPAY_WEBHOOK_SECRET", "prod_webhook_secret")

    admin_res = client.post(
        "/api/v1/auth/admin/login",
        json={"email": "admin@kaivora.in", "password": "Admin@Kaivora2026" if False else "Admin@1234"},
    )
    admin_headers = {"Authorization": f"Bearer {admin_res.json()['access_token']}"}

    # Admin updates platform commission rate to 15%
    comm_res = client.put(
        "/api/v1/admin/settings/commission",
        headers=admin_headers,
        json={"commission_percent": 15.0, "reason": "Festive season category adjustment"},
    )
    assert comm_res.status_code == 200
    assert comm_res.json()["commission_percent"] == 15.0

    # Verify AuditLog was recorded
    audit = db_session.scalar(
        select(AuditLog).where(AuditLog.action == "commission_rate_updated")
    )
    assert audit is not None
    assert "15.0%" in (audit.details or "")

    # Complete a booking and settle via Razorpay webhook -> should use 15% (₹75 / ₹425)
    w_auth = login_via_otp(client, "9876543210", "worker", "Rajan Kumar")
    w_headers = {"Authorization": f"Bearer {w_auth['access_token']}"}
    w_id = client.post(
        "/api/v1/workers/profile",
        headers=w_headers,
        json={
            "bio": "8 years electrical experience in RS Puram.",
            "experience_years": 8,
            "service_ids": ["svc-01"],
            "areas": ["RS Puram"],
            "bank_account_number": "123456789012",
            "bank_ifsc": "SBIN0001234",
        },
    ).json()["worker_id"]
    client.post(f"/api/v1/admin/workers/{w_id}/verify", headers=admin_headers, json={"decision": "approved"})
    client.patch("/api/v1/workers/availability", headers=w_headers, json={"is_online": True})

    c_auth = login_via_otp(client, "9842156789", "customer", "Arun Prakash")
    c_headers = {"Authorization": f"Bearer {c_auth['access_token']}"}
    addr_id = client.post(
        "/api/v1/bookings/addresses",
        headers=c_headers,
        json={"label": "Home", "line1": "42, Nehru Street", "area": "RS Puram", "pincode": "641002"},
    ).json()["id"]
    bkg_id = client.post(
        "/api/v1/bookings",
        headers=c_headers,
        json={
            "service_id": "svc-01",
            "address_id": addr_id,
            "booking_type": "instant",
            "problem_description": "Install living room ceiling fan.",
        },
    ).json()["id"]

    client.post(f"/api/v1/workers/bookings/{bkg_id}/accept", headers=w_headers)
    client.patch(f"/api/v1/bookings/{bkg_id}/status", headers=w_headers, json={"to_status": "worker_arriving"})

    # Wrong OTP must fail
    bad_otp = client.patch(
        f"/api/v1/bookings/{bkg_id}/status",
        headers=w_headers,
        json={"to_status": "in_progress", "start_otp": "0000"},
    )
    assert bad_otp.status_code == 400

    # Valid OTP succeeds, plus live GPS + chat message + completion
    assert client.patch(f"/api/v1/bookings/{bkg_id}/status", headers=w_headers, json={"to_status": "in_progress", "start_otp": "4821"}).status_code == 200
    assert client.post(f"/api/v1/integrations/bookings/{bkg_id}/location", headers=w_headers, json={"latitude": 11.0090, "longitude": 76.9501}).status_code == 200
    assert client.post(f"/api/v1/integrations/bookings/{bkg_id}/messages", headers=c_headers, json={"content": "Please ring the ground floor bell"}).status_code == 200
    assert client.patch(f"/api/v1/bookings/{bkg_id}/status", headers=w_headers, json={"to_status": "completed", "final_price": 500.0}).status_code == 200

    # Webhook settles at 15%
    body = json.dumps(
        {
            "event": "payment.captured",
            "payload": {"payment": {"entity": {"id": "pay_rzp_15pct", "order_id": "ord_15", "method": "upi", "notes": {"booking_id": bkg_id}}}},
        }
    ).encode()
    sig = hmac.new(b"prod_webhook_secret", body, hashlib.sha256).hexdigest()
    settle = client.post(
        "/api/v1/payments/webhook/razorpay",
        content=body,
        headers={"X-Razorpay-Signature": sig, "Content-Type": "application/json"},
    )
    assert settle.status_code == 200
    assert settle.json()["commission_amount"] == 75.0
    assert settle.json()["worker_earning"] == 425.0

    # Notification recorded for customer
    notifs = client.get("/api/v1/integrations/notifications", headers=c_headers)
    assert notifs.status_code == 200
    assert len(notifs.json()) >= 1


def test_concurrent_booking_acceptance_single_winner(tmp_path):
    db_file = tmp_path / "concurrency.db"
    engine = create_engine(
        f"sqlite:///{db_file}",
        connect_args={"check_same_thread": False, "timeout": 15},
    )
    Base.metadata.create_all(bind=engine)
    SessionTesting = sessionmaker(autocommit=False, autoflush=False, bind=engine)

    with SessionTesting() as db:
        db.add(ServiceCategory(id="cat-01", name="Electrician", slug="electrician"))
        db.add(Service(id="svc-01", category_id="cat-01", name="Fan Installation", base_price=299.0))
        admin = User(id="usr-admin", phone="9000000000", email="admin@kaivora.in", name="Admin", role="admin")
        db.add(admin)
        db.flush()
        db.add(AdminUser(user_id=admin.id, password_hash=hash_password("Admin@1234"), is_superadmin=True))
        db.commit()

    def _override_db():
        db = SessionTesting()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = _override_db
    try:
        with TestClient(app) as c:
            admin_token = c.post(
                "/api/v1/auth/admin/login",
                json={"email": "admin@kaivora.in", "password": "Admin@1234"},
            ).json()["access_token"]
            admin_headers = {"Authorization": f"Bearer {admin_token}"}

            worker_headers_list = []
            for idx in range(5):
                w_auth = login_via_otp(c, f"987654321{idx}", "worker", f"Worker {idx}")
                wh = {"Authorization": f"Bearer {w_auth['access_token']}"}
                wid = c.post(
                    "/api/v1/workers/profile",
                    headers=wh,
                    json={
                        "bio": "Experienced Coimbatore electrician.",
                        "experience_years": 5,
                        "service_ids": ["svc-01"],
                        "areas": ["RS Puram"],
                        "bank_account_number": f"12345678901{idx}",
                        "bank_ifsc": "SBIN0001234",
                    },
                ).json()["worker_id"]
                c.post(f"/api/v1/admin/workers/{wid}/verify", headers=admin_headers, json={"decision": "approved"})
                c.patch("/api/v1/workers/availability", headers=wh, json={"is_online": True})
                worker_headers_list.append(wh)

            cust_auth = login_via_otp(c, "9842156789", "customer", "Arun Prakash")
            ch = {"Authorization": f"Bearer {cust_auth['access_token']}"}
            addr_id = c.post(
                "/api/v1/bookings/addresses",
                headers=ch,
                json={"label": "Home", "line1": "42, Nehru Street", "area": "RS Puram", "pincode": "641002"},
            ).json()["id"]
            bkg_id = c.post(
                "/api/v1/bookings",
                headers=ch,
                json={
                    "service_id": "svc-01",
                    "address_id": addr_id,
                    "booking_type": "instant",
                    "problem_description": "Need immediate fan repair.",
                },
            ).json()["id"]

            def try_accept(headers):
                return c.post(f"/api/v1/workers/bookings/{bkg_id}/accept", headers=headers).status_code

            with ThreadPoolExecutor(max_workers=5) as pool:
                statuses = list(pool.map(try_accept, worker_headers_list))

            assert statuses.count(200) == 1
            assert statuses.count(409) == 4
    finally:
        app.dependency_overrides.clear()
        engine.dispose()
