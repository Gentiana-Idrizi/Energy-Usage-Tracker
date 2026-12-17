from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Reading
from app.schemas import DailyUsage, StatsSummary
from app.services.reading_service import apply_device_filter


def get_summary(db: Session, price_per_kwh: float, device: str | None = None) -> StatsSummary:
    statement = apply_device_filter(
        select(
            func.coalesce(func.sum(Reading.kwh), 0.0),
            func.count(func.distinct(Reading.date)),
            func.count(Reading.id),
        ),
        device,
    )
    total, days, count = db.execute(statement).one()

    return StatsSummary(
        total_kwh=round(total, 2),
        daily_average_kwh=round(total / days, 2) if days else 0.0,
        estimated_cost=round(total * price_per_kwh, 2),
        price_per_kwh=price_per_kwh,
        readings_count=count,
    )


def get_daily_usage(db: Session, device: str | None = None) -> list[DailyUsage]:
    statement = apply_device_filter(
        select(Reading.date, func.sum(Reading.kwh)),
        device,
    ).group_by(Reading.date).order_by(Reading.date)

    return [DailyUsage(date=day, kwh=round(kwh, 2)) for day, kwh in db.execute(statement)]
