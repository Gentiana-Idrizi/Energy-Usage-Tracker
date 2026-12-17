import random
from datetime import date, timedelta

from sqlalchemy import delete, func, select

from app.db.init_db import init_db
from app.db.session import SessionLocal
from app.models import Reading

DAYS = 14

DEVICES = {
    "Kitchen": (3.0, 6.0),
    "Living room": (1.5, 4.0),
    "Heating": (8.0, 15.0),
    "Office": (1.0, 2.5),
}


def seed() -> int:
    init_db()

    with SessionLocal() as db:
        db.execute(delete(Reading))

        today = date.today()
        for offset in range(DAYS - 1, -1, -1):
            day = today - timedelta(days=offset)
            for device, (low, high) in DEVICES.items():
                db.add(Reading(date=day, device=device, kwh=round(random.uniform(low, high), 2)))

        db.commit()
        return db.scalar(select(func.count(Reading.id)))


if __name__ == "__main__":
    print(f"Added {seed()} demo readings.")
