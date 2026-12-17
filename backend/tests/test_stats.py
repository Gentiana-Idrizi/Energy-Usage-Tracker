def test_summary_for_empty_database(client):
    response = client.get("/api/stats")

    assert response.status_code == 200
    assert response.json() == {
        "total_kwh": 0.0,
        "daily_average_kwh": 0.0,
        "estimated_cost": 0.0,
        "price_per_kwh": 0.08,
        "readings_count": 0,
    }


def test_summary_totals(client, create_reading):
    create_reading(date="2026-12-01", kwh=10)
    create_reading(date="2026-12-01", kwh=5)
    create_reading(date="2026-12-02", kwh=15)

    stats = client.get("/api/stats", params={"price_per_kwh": 0.1}).json()

    assert stats["total_kwh"] == 30
    assert stats["daily_average_kwh"] == 15
    assert stats["estimated_cost"] == 3
    assert stats["readings_count"] == 3


def test_summary_filtered_by_device(client, create_reading):
    create_reading(device="Kitchen", kwh=4)
    create_reading(device="Heating", kwh=12)

    stats = client.get("/api/stats", params={"device": "Heating"}).json()

    assert stats["total_kwh"] == 12
    assert stats["readings_count"] == 1


def test_daily_usage_groups_by_date(client, create_reading):
    create_reading(date="2026-12-02", kwh=3)
    create_reading(date="2026-12-01", kwh=1.5)
    create_reading(date="2026-12-01", kwh=2.5)

    response = client.get("/api/stats/daily")

    assert response.json() == [
        {"date": "2026-12-01", "kwh": 4.0},
        {"date": "2026-12-02", "kwh": 3.0},
    ]


def test_invalid_price_is_rejected(client):
    assert client.get("/api/stats", params={"price_per_kwh": 0}).status_code == 422
