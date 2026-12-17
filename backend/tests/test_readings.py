def test_health_check(client):
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_create_and_list_readings(client, create_reading):
    created = create_reading(device="  Office  ", kwh=2.5)

    assert created["device"] == "Office"

    response = client.get("/api/readings")
    assert response.status_code == 200
    assert response.json() == [created]


def test_readings_are_sorted_newest_first(client, create_reading):
    create_reading(date="2026-12-01")
    create_reading(date="2026-12-03")
    create_reading(date="2026-12-02")

    dates = [reading["date"] for reading in client.get("/api/readings").json()]

    assert dates == ["2026-12-03", "2026-12-02", "2026-12-01"]


def test_filter_readings_by_device(client, create_reading):
    create_reading(device="Kitchen")
    create_reading(device="Heating")

    response = client.get("/api/readings", params={"device": "Heating"})

    assert [reading["device"] for reading in response.json()] == ["Heating"]


def test_create_reading_rejects_invalid_data(client):
    response = client.post(
        "/api/readings", json={"date": "2026-12-01", "device": "   ", "kwh": -1}
    )

    assert response.status_code == 422


def test_delete_reading(client, create_reading):
    reading = create_reading()

    assert client.delete(f"/api/readings/{reading['id']}").status_code == 204
    assert client.get("/api/readings").json() == []


def test_delete_missing_reading_returns_404(client):
    assert client.delete("/api/readings/999").status_code == 404


def test_list_devices(client, create_reading):
    create_reading(device="Office")
    create_reading(device="Kitchen")
    create_reading(device="Office")

    assert client.get("/api/devices").json() == ["Kitchen", "Office"]
