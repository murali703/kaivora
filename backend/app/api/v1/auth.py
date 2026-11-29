import secrets
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.redis_client import get_cache
from app.core.security import create_access_token, verify_password
from app.integrations.providers import OtpProvider
from app.models.user import AdminUser, CustomerProfile, User, WorkerProfile
from app.schemas.auth import AdminLoginRequest, SendOtpRequest, TokenResponse, VerifyOtpRequest

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/send-otp")
def send_otp(payload: SendOtpRequest):
    cache = get_cache()
    otp = f"{secrets.randbelow(900000) + 100000}"
    cache.setex(f"otp:{payload.role}:{payload.phone}", 300, otp)
    delivery = OtpProvider.dispatch(payload.phone, otp)
    resp = {"message": "OTP dispatched", "phone": payload.phone, "expires_in_seconds": 300, "provider": delivery["provider"]}
    if settings.ENVIRONMENT == "development" and not settings.OTP_PROVIDER_API_KEY:
        resp["dev_otp"] = otp
    return resp


@router.post("/verify-otp", response_model=TokenResponse)
def verify_otp(payload: VerifyOtpRequest, db: Session = Depends(get_db)):
    cache = get_cache()
    key = f"otp:{payload.role}:{payload.phone}"
    stored_otp = cache.get(key)
    if not stored_otp or stored_otp != payload.otp:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired OTP")

    cache.delete(key)
    user = db.scalar(select(User).where(User.phone == payload.phone))
    if not user:
        user = User(
            phone=payload.phone,
            name=payload.name or f"KAIVORA {payload.role.title()}",
            role=payload.role,
        )
        db.add(user)
        db.flush()
        if payload.role == "customer":
            db.add(CustomerProfile(user_id=user.id))
        elif payload.role == "worker":
            db.add(WorkerProfile(user_id=user.id, verification_status="pending"))
        db.commit()
        db.refresh(user)

    token = create_access_token(subject=user.id, role=user.role)
    return TokenResponse(access_token=token, user_id=user.id, role=user.role, name=user.name)


@router.post("/admin/login", response_model=TokenResponse)
def admin_login(payload: AdminLoginRequest, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == payload.email, User.role == "admin"))
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid admin credentials")
    admin_row = db.scalar(select(AdminUser).where(AdminUser.user_id == user.id))
    if not admin_row or not verify_password(payload.password, admin_row.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid admin credentials")

    token = create_access_token(subject=user.id, role="admin")
    return TokenResponse(access_token=token, user_id=user.id, role="admin", name=user.name)
