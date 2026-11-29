from tests.test_auth_and_rbac import login_via_otp


def test_integrations_maps_storage_and_websocket(client):
    # Integration status
    status_res = client.get("/api/v1/integrations/status")
    assert status_res.status_code == 200
    assert status_res.json()["websocket_realtime"] is True

    # Maps ETA estimation between Coimbatore localities
    maps_res = client.post(
        "/api/v1/integrations/maps/estimate",
        json={"origin_area": "Gandhipuram", "dest_area": "RS Puram"},
    )
    assert maps_res.status_code == 200
    assert maps_res.json()["distance_km"] > 0
    assert maps_res.json()["eta_minutes"] >= 4

    # Authenticated storage upload
    auth = login_via_otp(client, "9842156789", "customer", "Arun Prakash")
    upload_res = client.post(
        "/api/v1/integrations/storage/upload",
        headers={"Authorization": f"Bearer {auth['access_token']}"},
        data={"folder": "bookings"},
        files={"file": ("issue.jpg", b"fake-image-bytes", "image/jpeg")},
    )
    assert upload_res.status_code == 200
    assert upload_res.json()["url"].startswith("/uploads/bookings/")

    # WebSocket real-time room connection
    with client.websocket_connect("/api/v1/ws/bookings/bkg-test-01") as ws:
        hello = ws.receive_json()
        assert hello["type"] == "connected"
        ws.send_json({"type": "ping", "note": "alive"})
        echoed = ws.receive_json()
        assert echoed["type"] == "ping"
        assert echoed["booking_id"] == "bkg-test-01"
