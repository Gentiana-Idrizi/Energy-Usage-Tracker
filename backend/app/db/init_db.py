from app.db.base import Base
from app.db.session import engine
from app.models import Reading

MODELS = [Reading]


def init_db() -> None:
    Base.metadata.create_all(bind=engine, tables=[model.__table__ for model in MODELS])
