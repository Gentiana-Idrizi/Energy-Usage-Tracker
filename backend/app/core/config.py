import os

from dotenv import load_dotenv

load_dotenv()


class Settings:
    app_name: str = "Energy Usage Tracker API"
    app_version: str = "1.0.0"
    api_prefix: str = "/api"
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./energy.db")
    cors_origins: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
        ).split(",")
        if origin.strip()
    ]
    default_price_per_kwh: float = float(os.getenv("PRICE_PER_KWH", "0.08"))


settings = Settings()
