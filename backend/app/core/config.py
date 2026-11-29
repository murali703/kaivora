from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "KAIVORA API"
    API_V1_PREFIX: str = "/api/v1"
    ENVIRONMENT: str = "development"

    # Database: PostgreSQL+PostGIS in prod, SQLite fallback for local dev/tests
    DATABASE_URL: str = "sqlite:///./kaivora.db"
    REDIS_URL: str = "redis://localhost:6379/0"

    # Security / JWT (override via .env in production)
    SECRET_KEY: str = "dev-only-change-in-production-kaivora-secret-key"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24

    # Business & Runtime rules
    DEFAULT_COMMISSION_PERCENT: float = 10.0
    DEFAULT_SEARCH_RADIUS_KM: float = 10.0
    ENABLE_DEMO_SEED: bool = True
    CORS_ORIGINS: str = "http://localhost:3000,http://localhost:8081,http://localhost:19006"

    # External Webhooks & Providers (set via environment variables)
    RAZORPAY_KEY_ID: str = ""
    RAZORPAY_KEY_SECRET: str = ""
    RAZORPAY_WEBHOOK_SECRET: str = ""
    GOOGLE_MAPS_API_KEY: str = ""
    FCM_SERVER_KEY: str = ""
    OTP_PROVIDER_API_KEY: str = ""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
