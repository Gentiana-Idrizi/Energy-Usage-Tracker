from fastapi import APIRouter, Query

from app.api.deps import DbSession
from app.core.config import settings
from app.schemas import DailyUsage, StatsSummary
from app.services import stats_service

router = APIRouter(prefix="/stats", tags=["Statistics"])


@router.get("", response_model=StatsSummary)
def get_summary(
    db: DbSession,
    device: str | None = None,
    price_per_kwh: float = Query(settings.default_price_per_kwh, gt=0),
):
    return stats_service.get_summary(db, price_per_kwh, device)


@router.get("/daily", response_model=list[DailyUsage])
def get_daily_usage(db: DbSession, device: str | None = None):
    return stats_service.get_daily_usage(db, device)
