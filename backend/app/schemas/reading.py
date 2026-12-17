import datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator


class ReadingBase(BaseModel):
    date: datetime.date
    device: str = Field(min_length=1, max_length=100)
    kwh: float = Field(gt=0, le=10000)


class ReadingCreate(ReadingBase):
    @field_validator("device")
    @classmethod
    def strip_device(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Device must not be empty")
        return value


class ReadingRead(ReadingBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
