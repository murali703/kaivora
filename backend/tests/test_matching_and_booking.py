from tests.test_auth_and_rbac import login_via_otp


def test_matching_and_atomic_booking_acceptance(client):
    admin_res = client.post(
        "/api/v1/auth/admin/login",
        json={"email": "admin@kaivora.in", "password": "Admin@1234"},
    )
    admin_headers = {"Authorization": f"Bearer {admin_res.json()['access_token']}"}

    # Register two workers in Coimbatore
    w1_auth = login_via_otp(client, "9876543210", "worker", "Rajan Kumar")
    w1_headers = {"Authorization": f"Bearer {w1_auth['access_token']}"}
    w1_reg = client.post(
        "/api/v1/workers/profile",
        headers=w1_headers,
        json={
            "bio": "8 years electrical experience in RS Puram, Coimbatore.",
            "experience_years": 8,
            "service_ids": ["svc-01"],
            "areas": ["RS Puram", "Saibaba Colony"],
            "bank_account_number": "123456789012",
            "bank_ifsc": "SBIN0001234",
        },
    )
    assert w1_reg.status_code == 200
    w1_id = w1_reg.json()["worker_id"]

    # Unverified worker cannot go online
    blocked_online = client.patch(
        "/api/v1/workers/availability",
        headers=w1_headers,
        json={"is_online": True},
    )
    assert blocked_online.status_code == 403

    w2_auth = login_via_otp(client, "9876543211", "worker", "Murugan S")
    w2_headers = {"Authorization": f"Bearer {w2_auth['access_token']}"}
    w2_reg = client.post(
        "/api/v1/workers/profile",
        headers=w2_headers,
        json={
            "bio": "6 years electrical experience in Peelamedu, Coimbatore.",
            "experience_years": 6,
            "service_ids": ["svc-01"],
            "areas": ["RS Puram", "Peelamedu"],
            "bank_account_number": "987654321012",
            "bank_ifsc": "HDFC0001234",
        },
    )
    w2_id = w2_reg.json()["worker_id"]

    # Admin verifies both workers
    assert client.post(f"/api/v1/admin/workers/{w1_id}/verify", headers=admin_headers, json={"decision": "approved"}).status_code == 200
    assert client.post(f"/api/v1/admin/workers/{w2_id}/verify", headers=admin_headers, json={"decision": "approved"}).status_code == 200

    # Both go online
    assert client.patch("/api/v1/workers/availability", headers=w1_headers, json={"is_online": True, "latitude": 11.0168, "longitude": 76.9558}).status_code == 200
    assert client.patch("/api/v1/workers/availability", headers=w2_headers, json={"is_online": True, "latitude": 11.0280, "longitude": 76.9950}).status_code == 200

    # Customer creates address & booking
    cust_auth = login_via_otp(client, "9842156789", "customer", "Arun Prakash")
    cust_headers = {"Authorization": f"Bearer {cust_auth['access_token']}"}
    addr_res = client.post(
        "/api/v1/bookings/addresses",
        headers=cust_headers,
        json={"label": "Home", "line1": "42, Nehru Street", "area": "RS Puram", "pincode": "641002"},
    )
    assert addr_res.status_code == 200
    addr_id = addr_res.json()["id"]

    bkg_res = client.post(
        "/api/v1/bookings",
        headers=cust_headers,
        json={
            "service_id": "svc-01",
            "address_id": addr_id,
            "booking_type": "instant",
            "problem_description": "Ceiling fan regulator needs replacement.",
        },
    )
    assert bkg_res.status_code == 201
    bkg = bkg_res.json()
    assert bkg["status"] == "searching"
    assert set(bkg["matched_worker_ids"]) == {w1_id, w2_id}

    # Worker 1 accepts -> 200; Worker 2 tries to accept same booking -> 409 Conflict
    accept_1 = client.post(f"/api/v1/workers/bookings/{bkg['id']}/accept", headers=w1_headers)
    assert accept_1.status_code == 200
    assert accept_1.json()["worker_id"] == w1_id

    accept_2 = client.post(f"/api/v1/workers/bookings/{bkg['id']}/accept", headers=w2_headers)
    assert accept_2.status_code == 409
