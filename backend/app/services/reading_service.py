from sqlalchemy import Select, select
from sqlalchemy.orm import Session

from app.models import Reading
from app.schemas import ReadingCreate


def apply_device_filter(statement: Select, device: str | None) -> Select:
    if device:
        return statement.where(Reading.device == device)
    return statement


def list_readings(db: Session, device: str | None = None) -> list[Reading]:
    statement = apply_device_filter(select(Reading), device).order_by(
        Reading.date.desc(), Reading.id.desc()
    )
    return list(db.scalars(statement))


def create_reading(db: Session, data: ReadingCreate) -> Reading:
    reading = Reading(**data.model_dump())
    db.add(reading)
    db.commit()
    db.refresh(reading)
    return reading


def delete_reading(db: Session, reading_id: int) -> bool:
    reading = db.get(Reading, reading_id)
    if reading is None:
        return False
    db.delete(reading)
    db.commit()
    return True


def list_devices(db: Session) -> list[str]:
    statement = select(Reading.device).distinct().order_by(Reading.device)
    return list(db.scalars(statement))
