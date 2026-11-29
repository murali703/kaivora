from datetime import datetime, timezone
from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.booking import Booking, BookingStatusHistory
from app.models.finance import CommissionRecord, Payment, PlatformSetting


def get_commission_percent(db: Session) -> float:
    setting = db.get(PlatformSetting, "commission_percent")
    if not setting:
        return settings.DEFAULT_COMMISSION_PERCENT
    try:
        return float(setting.value)
    except ValueError:
        return settings.DEFAULT_COMMISSION_PERCENT


def record_verified_payment(
    db: Session,
    booking_id: str,
    gateway_order_id: str | None,
    gateway_payment_id: str,
    method: str = "upi",
    actor_id: str = "razorpay_webhook",
) -> tuple[Payment, CommissionRecord]:
    booking = db.get(Booking, booking_id)
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    if booking.status not in ("completed", "paid"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Payment can only be settled for completed bookings",
        )

    existing_payment = db.scalar(
        select(Payment).where(Payment.gateway_payment_id == gateway_payment_id)
    )
    if existing_payment:
        existing_comm = db.scalar(select(CommissionRecord).where(CommissionRecord.booking_id == booking.id))
        if existing_comm:
            return existing_payment, existing_comm

    gross = booking.final_price if booking.final_price is not None else booking.estimated_price
    commission_pct = get_commission_percent(db)
    commission_amt = round(gross * (commission_pct / 100.0), 2)
    worker_earning = round(gross - commission_amt, 2)

    payment = Payment(
        booking_id=booking.id,
        amount=gross,
        method=method,
        status="completed",
        gateway_order_id=gateway_order_id,
        gateway_payment_id=gateway_payment_id,
        paid_at=datetime.now(timezone.utc),
    )
    db.add(payment)

    commission = db.scalar(select(CommissionRecord).where(CommissionRecord.booking_id == booking.id))
    if not commission:
        commission = CommissionRecord(
            booking_id=booking.id,
            worker_id=booking.worker_id or "",
            gross_amount=gross,
            commission_percent=commission_pct,
            commission_amount=commission_amt,
            worker_earning=worker_earning,
        )
        db.add(commission)

    if booking.status != "paid":
        prev = booking.status
        booking.status = "paid"
        db.add(
            BookingStatusHistory(
                booking_id=booking.id,
                from_status=prev,
                to_status="paid",
                changed_by=actor_id,
                note=f"Verified payment {gateway_payment_id}",
            )
        )

    db.commit()
    db.refresh(payment)
    db.refresh(commission)
    return payment, commission
