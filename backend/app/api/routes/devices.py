from fastapi import APIRouter

from app.api.deps import DbSession
from app.services import reading_service

router = APIRouter(prefix="/devices", tags=["Devices"])


@router.get("", response_model=list[str])
def list_devices(db: DbSession):
    return reading_service.list_devices(db)
