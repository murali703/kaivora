from app.core.redis_client import get_cache


def login_via_otp(client, phone: str, role: str, name: str) -> dict:
    res = client.post("/api/v1/auth/send-otp", json={"phone": phone, "role": role})
    assert res.status_code == 200
    otp = get_cache().get(f"otp:{role}:{phone}")
    assert otp is not None

    verify = client.post(
        "/api/v1/auth/verify-otp",
        json={"phone": phone, "otp": otp, "role": role, "name": name},
    )
    assert verify.status_code == 200
    return verify.json()


def test_otp_auth_and_rbac(client):
    customer_auth = login_via_otp(client, "9842156789", "customer", "Arun Prakash")
    assert customer_auth["role"] == "customer"

    # Customer cannot access admin overview
    forbidden = client.get(
        "/api/v1/admin/overview",
        headers={"Authorization": f"Bearer {customer_auth['access_token']}"},
    )
    assert forbidden.status_code == 403

    # Admin login succeeds and accesses overview
    admin_res = client.post(
        "/api/v1/auth/admin/login",
        json={"email": "admin@kaivora.in", "password": "Admin@1234"},
    )
    assert admin_res.status_code == 200
    admin_token = admin_res.json()["access_token"]

    overview = client.get(
        "/api/v1/admin/overview",
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    assert overview.status_code == 200
    assert overview.json()["total_customers"] == 1
