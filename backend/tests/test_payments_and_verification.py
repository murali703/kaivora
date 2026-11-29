import hashlib
import hmac
import json
from app.core.config import settings
from tests.test_auth_and_rbac import login_via_otp


def test_razorpay_webhook_and_commission_calculation(client, monkeypatch):
    monkeypatch.setattr(settings, "RAZORPAY_WEBHOOK_SECRET", "test_razorpay_secret")

    admin_res = client.post(
        "/api/v1/auth/admin/login",
        json={"email": "admin@kaivora.in", "password": "Admin@1234"},
    )
    admin_headers = {"Authorization": f"Bearer {admin_res.json()['access_token']}"}

    # Setup verified online worker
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

    # Customer books ₹500 service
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
            "problem_description": "Ceiling fan installation in living room.",
        },
    ).json()["id"]

    # Accept -> Arriving -> In Progress (OTP) -> Completed
    assert client.post(f"/api/v1/workers/bookings/{bkg_id}/accept", headers=w_headers).status_code == 200
    assert client.patch(f"/api/v1/bookings/{bkg_id}/status", headers=w_headers, json={"to_status": "worker_arriving"}).status_code == 200
    assert client.patch(f"/api/v1/bookings/{bkg_id}/status", headers=w_headers, json={"to_status": "in_progress", "start_otp": "4821"}).status_code == 200
    assert client.patch(f"/api/v1/bookings/{bkg_id}/status", headers=w_headers, json={"to_status": "completed", "final_price": 500.0}).status_code == 200

    # Invalid webhook signature must fail with 401
    webhook_payload = json.dumps(
        {
            "event": "payment.captured",
            "payload": {
                "payment": {
                    "entity": {
                        "id": "pay_rzp_12345",
                        "order_id": "order_123",
                        "method": "upi",
                        "notes": {"booking_id": bkg_id},
                    }
                }
            },
        }
    ).encode()

    bad_sig = client.post(
        "/api/v1/payments/webhook/razorpay",
        content=webhook_payload,
        headers={"X-Razorpay-Signature": "invalid_sig", "Content-Type": "application/json"},
    )
    assert bad_sig.status_code == 401

    # Valid HMAC-SHA256 signature succeeds & records 10% commission (₹50 / ₹450)
    valid_sig = hmac.new(b"test_razorpay_secret", webhook_payload, hashlib.sha256).hexdigest()
    good_res = client.post(
        "/api/v1/payments/webhook/razorpay",
        content=webhook_payload,
        headers={"X-Razorpay-Signature": valid_sig, "Content-Type": "application/json"},
    )
    assert good_res.status_code == 200
    data = good_res.json()
    assert data["commission_amount"] == 50.0
    assert data["worker_earning"] == 450.0
