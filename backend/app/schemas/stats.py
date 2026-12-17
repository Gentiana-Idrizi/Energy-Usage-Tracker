import datetime

from pydantic import BaseModel


class DailyUsage(BaseModel):
    date: datetime.date
    kwh: float


class StatsSummary(BaseModel):
    total_kwh: float
    daily_average_kwh: float
    estimated_cost: float
    price_per_kwh: float
    readings_count: int
