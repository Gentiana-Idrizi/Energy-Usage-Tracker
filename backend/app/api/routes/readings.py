from fastapi import APIRouter, HTTPException, status

from app.api.deps import DbSession
from app.schemas import ReadingCreate, ReadingRead
from app.services import reading_service

router = APIRouter(prefix="/readings", tags=["Readings"])


@router.get("", response_model=list[ReadingRead])
def list_readings(db: DbSession, device: str | None = None):
    return reading_service.list_readings(db, device)


@router.post("", response_model=ReadingRead, status_code=status.HTTP_201_CREATED)
def create_reading(payload: ReadingCreate, db: DbSession):
    return reading_service.create_reading(db, payload)


@router.delete("/{reading_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_reading(reading_id: int, db: DbSession):
    if not reading_service.delete_reading(db, reading_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reading not found")
