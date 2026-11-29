from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import require_role
from app.core.ws_manager import ws_manager
from app.models.booking import Booking
from app.models.engagement import Notification
from app.models.user import Address, User
from app.schemas.booking import (
    AddressCreateRequest,
    BookingCreateRequest,
    BookingResponse,
    BookingStatusUpdateRequest,
)
from app.services.booking_service import create_booking_with_matching, transition_booking_status

router = APIRouter(prefix="/bookings", tags=["Bookings"])


@router.post("/addresses")
def create_address(
    payload: AddressCreateRequest,
    customer: User = Depends(require_role("customer")),
    db: Session = Depends(get_db),
):
    addr = Address(
        user_id=customer.id,
        label=payload.label,
        line1=payload.line1,
        area=payload.area,
        city=payload.city,
        state=payload.state,
        pincode=payload.pincode,
        latitude=payload.latitude,
        longitude=payload.longitude,
    )
    db.add(addr)
    db.commit()
    db.refresh(addr)
    return {"id": addr.id, "area": addr.area, "city": addr.city}


@router.post("", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
def create_booking(
    payload: BookingCreateRequest,
    customer: User = Depends(require_role("customer")),
    db: Session = Depends(get_db),
):
    booking, matched_ids = create_booking_with_matching(db, customer=customer, payload=payload)
    return BookingResponse(
        id=booking.id,
        booking_number=booking.booking_number,
        customer_id=booking.customer_id,
        worker_id=booking.worker_id,
        service_id=booking.service_id,
        status=booking.status,
        booking_type=booking.booking_type,
        estimated_price=booking.estimated_price,
        final_price=booking.final_price,
        matched_worker_ids=matched_ids,
    )


@router.get("/{booking_id}")
def get_booking(
    booking_id: str,
    user: User = Depends(require_role("customer", "worker", "admin")),
    db: Session = Depends(get_db),
):
    booking = db.get(Booking, booking_id)
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    if user.role == "customer" and booking.customer_id != user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    return {
        "id": booking.id,
        "booking_number": booking.booking_number,
        "status": booking.status,
        "worker_id": booking.worker_id,
        "estimated_price": booking.estimated_price,
        "final_price": booking.final_price,
    }


@router.patch("/{booking_id}/status")
async def update_booking_status(
    booking_id: str,
    payload: BookingStatusUpdateRequest,
    user: User = Depends(require_role("customer", "worker", "admin")),
    db: Session = Depends(get_db),
):
    booking = db.get(Booking, booking_id)
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    updated = transition_booking_status(
        db,
        booking=booking,
        to_status=payload.to_status,
        actor=user,
        start_otp=payload.start_otp,
        final_price=payload.final_price,
        note=payload.note,
    )
    db.add(
        Notification(
            user_id=updated.customer_id,
            title=f"Booking {updated.booking_number} Updated",
            body=f"Status changed to {updated.status.replace('_', ' ').title()}",
            notif_type="booking",
        )
    )
    db.commit()
    await ws_manager.broadcast(
        updated.id,
        {"type": "booking_status", "booking_id": updated.id, "status": updated.status, "final_price": updated.final_price},
    )
    return {"id": updated.id, "status": updated.status, "final_price": updated.final_price}
