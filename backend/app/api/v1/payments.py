import json
import uuid
from fastapi import APIRouter, Depends, Header, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.deps import require_role
from app.core.security import verify_razorpay_signature
from app.integrations.providers import RazorpayGateway
from app.models.booking import Booking
from app.models.user import User
from app.schemas.payment import CashPaymentConfirmRequest, PaymentInitiateRequest
from app.services.payment_service import record_verified_payment

router = APIRouter(prefix="/payments", tags=["Payments"])


@router.post("/initiate")
async def initiate_payment(
    payload: PaymentInitiateRequest,
    customer: User = Depends(require_role("customer")),
    db: Session = Depends(get_db),
):
    booking = db.get(Booking, payload.booking_id)
    if not booking or booking.customer_id != customer.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    if booking.status != "completed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Booking must be completed before payment",
        )

    amount = booking.final_price if booking.final_price is not None else booking.estimated_price
    order_info = await RazorpayGateway.create_order(
        amount_inr=amount,
        receipt=booking.booking_number,
        notes={"booking_id": booking.id},
    )
    return {
        "order_id": order_info["order_id"],
        "provider": order_info["provider"],
        "booking_id": booking.id,
        "amount_inr": amount,
        "method": payload.method,
        "status": "pending_gateway_verification",
    }


@router.post("/webhook/razorpay")
async def razorpay_webhook(
    request: Request,
    x_razorpay_signature: str | None = Header(default=None),
    db: Session = Depends(get_db),
):
    raw_body = await request.body()
    if not verify_razorpay_signature(raw_body, x_razorpay_signature or "", settings.RAZORPAY_WEBHOOK_SECRET):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Razorpay webhook signature")

    event = json.loads(raw_body.decode("utf-8"))
    entity = event.get("payload", {}).get("payment", {}).get("entity", {})
    booking_id = entity.get("notes", {}).get("booking_id")
    payment_id = entity.get("id")
    order_id = entity.get("order_id")
    method = entity.get("method", "upi")

    if not booking_id or not payment_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing booking_id or payment_id")

    payment, commission = record_verified_payment(
        db,
        booking_id=booking_id,
        gateway_order_id=order_id,
        gateway_payment_id=payment_id,
        method=method,
    )
    return {
        "status": "verified",
        "payment_id": payment.id,
        "commission_amount": commission.commission_amount,
        "worker_earning": commission.worker_earning,
    }


@router.post("/cash-confirm")
def confirm_cash_payment(
    payload: CashPaymentConfirmRequest,
    worker_user: User = Depends(require_role("worker", "admin")),
    db: Session = Depends(get_db),
):
    payment, commission = record_verified_payment(
        db,
        booking_id=payload.booking_id,
        gateway_order_id=None,
        gateway_payment_id=f"cash_{uuid.uuid4().hex[:10]}",
        method="cash",
        actor_id=worker_user.id,
    )
    return {
        "status": "settled",
        "payment_id": payment.id,
        "commission_amount": commission.commission_amount,
        "worker_earning": commission.worker_earning,
    }
