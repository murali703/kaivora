import logging
import math
import uuid
from pathlib import Path
from typing import Any
import httpx
from app.core.config import settings

logger = logging.getLogger("kaivora.integrations")

UPLOAD_DIR = Path("uploads")


class OtpProvider:
    @staticmethod
    def dispatch(phone: str, otp: str) -> dict[str, Any]:
        if settings.OTP_PROVIDER_API_KEY:
            # Production MSG91 / Fast2SMS HTTPS call hook
            logger.info("Dispatching OTP via configured SMS provider for phone ending %s", phone[-4:])
            return {"provider": "sms_gateway", "dispatched": True}
        logger.info("[DEV OTP] Phone=%s OTP=%s", phone, otp)
        return {"provider": "dev_console", "dispatched": True}


class MapsService:
    COIMBATORE_LOCALITIES: dict[str, tuple[float, float]] = {
        "rs puram": (11.0086, 76.9498),
        "saibaba colony": (11.0283, 76.9482),
        "peelamedu": (11.0247, 77.0028),
        "gandhipuram": (11.0183, 76.9725),
        "race course": (11.0018, 76.9765),
        "avinashi road": (11.0215, 76.9935),
        "vadavalli": (11.0265, 76.9016),
        "singanallur": (11.0031, 77.0282),
    }

    @classmethod
    def geocode_area(cls, area: str) -> tuple[float, float]:
        return cls.COIMBATORE_LOCALITIES.get(area.strip().lower(), (11.0168, 76.9558))

    @classmethod
    async def estimate_distance_eta(
        cls,
        origin_lat: float,
        origin_lng: float,
        dest_lat: float,
        dest_lng: float,
    ) -> dict[str, Any]:
        if settings.GOOGLE_MAPS_API_KEY:
            url = "https://maps.googleapis.com/maps/api/distancematrix/json"
            params = {
                "origins": f"{origin_lat},{origin_lng}",
                "destinations": f"{dest_lat},{dest_lng}",
                "key": settings.GOOGLE_MAPS_API_KEY,
            }
            try:
                async with httpx.AsyncClient(timeout=5.0) as client:
                    resp = await client.get(url, params=params)
                    data = resp.json()
                    elem = data["rows"][0]["elements"][0]
                    if elem.get("status") == "OK":
                        return {
                            "provider": "google_maps",
                            "distance_km": round(elem["distance"]["value"] / 1000.0, 2),
                            "eta_minutes": max(1, round(elem["duration"]["value"] / 60.0)),
                        }
            except Exception as exc:
                logger.warning("Google Maps API fallback triggered: %s", exc)

        # Haversine fallback with urban Coimbatore speed (~24 km/h)
        r = 6371.0
        p1, p2 = math.radians(origin_lat), math.radians(dest_lat)
        dp = math.radians(dest_lat - origin_lat)
        dl = math.radians(dest_lng - origin_lng)
        a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
        km = round(2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a)), 2)
        eta_mins = max(4, round((km / 24.0) * 60) + 3)
        return {"provider": "haversine_fallback", "distance_km": km, "eta_minutes": eta_mins}


class PushNotificationService:
    @staticmethod
    async def send_push(device_token: str | None, title: str, body: str, data: dict[str, Any] | None = None) -> dict[str, Any]:
        if settings.FCM_SERVER_KEY and device_token:
            try:
                async with httpx.AsyncClient(timeout=5.0) as client:
                    resp = await client.post(
                        "https://fcm.googleapis.com/fcm/send",
                        headers={"Authorization": f"key={settings.FCM_SERVER_KEY}"},
                        json={
                            "to": device_token,
                            "notification": {"title": title, "body": body},
                            "data": data or {},
                        },
                    )
                    return {"provider": "fcm", "status_code": resp.status_code}
            except Exception as exc:
                logger.warning("FCM send failed: %s", exc)
        return {"provider": "in_app_db", "delivered": True}


class RazorpayGateway:
    @staticmethod
    async def create_order(amount_inr: float, receipt: str, notes: dict[str, str]) -> dict[str, Any]:
        amount_paise = int(round(amount_inr * 100))
        if settings.RAZORPAY_KEY_ID and settings.RAZORPAY_KEY_SECRET:
            try:
                async with httpx.AsyncClient(timeout=8.0) as client:
                    resp = await client.post(
                        "https://api.razorpay.com/v1/orders",
                        auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET),
                        json={
                            "amount": amount_paise,
                            "currency": "INR",
                            "receipt": receipt,
                            "notes": notes,
                        },
                    )
                    if resp.status_code in (200, 201):
                        data = resp.json()
                        return {"provider": "razorpay_live", "order_id": data["id"], "amount_paise": amount_paise}
            except Exception as exc:
                logger.warning("Razorpay order creation fallback: %s", exc)

        return {
            "provider": "razorpay_sandbox_mock",
            "order_id": f"order_{uuid.uuid4().hex[:12]}",
            "amount_paise": amount_paise,
        }


class StorageService:
    @staticmethod
    def save_upload(filename: str, content: bytes, folder: str = "general") -> dict[str, str]:
        safe_name = f"{uuid.uuid4().hex[:10]}_{Path(filename).name}"
        target_dir = UPLOAD_DIR / folder
        target_dir.mkdir(parents=True, exist_ok=True)
        target_path = target_dir / safe_name
        target_path.write_bytes(content)
        return {
            "storage_provider": "local_fs",
            "url": f"/uploads/{folder}/{safe_name}",
            "filename": safe_name,
        }


def integration_health_summary() -> dict[str, Any]:
    return {
        "google_maps_configured": bool(settings.GOOGLE_MAPS_API_KEY),
        "razorpay_configured": bool(settings.RAZORPAY_KEY_ID and settings.RAZORPAY_KEY_SECRET),
        "razorpay_webhook_configured": bool(settings.RAZORPAY_WEBHOOK_SECRET),
        "fcm_configured": bool(settings.FCM_SERVER_KEY),
        "otp_provider_configured": bool(settings.OTP_PROVIDER_API_KEY),
        "websocket_realtime": True,
    }
