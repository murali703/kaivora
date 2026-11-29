from datetime import datetime, timedelta, timezone
from typing import Optional
import redis
from app.core.config import settings


class InMemoryCacheFallback:
    """Fallback cache when Redis is unavailable in local dev or unit tests."""

    def __init__(self) -> None:
        self._store: dict[str, tuple[str, datetime | None]] = {}

    def setex(self, key: str, ttl_seconds: int, value: str) -> None:
        expires_at = datetime.now(timezone.utc) + timedelta(seconds=ttl_seconds)
        self._store[key] = (value, expires_at)

    def get(self, key: str) -> Optional[str]:
        item = self._store.get(key)
        if not item:
            return None
        value, expires_at = item
        if expires_at and datetime.now(timezone.utc) > expires_at:
            self._store.pop(key, None)
            return None
        return value

    def delete(self, key: str) -> None:
        self._store.pop(key, None)


_fallback = InMemoryCacheFallback()


def get_cache():
    try:
        client = redis.Redis.from_url(settings.REDIS_URL, decode_responses=True, socket_connect_timeout=0.5)
        client.ping()
        return client
    except Exception:
        return _fallback
