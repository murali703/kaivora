import uuid
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.matching.engine import dispatch_booking_requests, find_and_rank_workers
from app.models.booking import Booking, BookingStatusHistory
from app.models.service import Service
from app.models.user import Address, User
from app.schemas.booking import BookingCreateRequest

ALLOWED_TRANSITIONS: dict[str, set[str]] = {
    "requested": {"searching", "accepted", "cancelled", "expired"},
    "searching": {"accepted", "cancelled", "expired"},
    "accepted": {"worker_arriving", "cancelled"},
    "worker_arriving": {"in_progress", "cancelled"},
    "in_progress": {"completed", "disputed"},
    "completed": {"paid", "disputed"},
    "paid": {"refunded", "disputed"},
    "disputed": {"refunded", "completed"},
    "cancelled": set(),
    "expired": set(),
    "refunded": set(),
}


def create_booking_with_matching(
    db: Session,
    customer: User,
    payload: BookingCreateRequest,
) -> tuple[Booking, list[str]]:
    service = db.get(Service, payload.service_id)
    if not service or not service.is_active:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found or inactive")

    address = db.get(Address, payload.address_id)
    if not address or address.user_id != customer.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Address not found for customer")

    booking_number = f"KAI-{uuid.uuid4().hex[:8].upper()}"
    booking = Booking(
        booking_number=booking_number,
        customer_id=customer.id,
        service_id=service.id,
        address_id=address.id,
        booking_type=payload.booking_type,
        scheduled_at=payload.scheduled_at,
        problem_description=payload.problem_description,
        estimated_price=service.base_price,
        status="requested",
    )
    db.add(booking)
    db.flush()

    db.add(
        BookingStatusHistory(
            booking_id=booking.id,
            from_status=None,
            to_status="requested",
            changed_by=customer.id,
            note="Booking created",
        )
    )

    ranked = find_and_rank_workers(db, service_id=service.id, address=address)
    matched_ids = dispatch_booking_requests(db, booking, ranked)
    db.commit()
    db.refresh(booking)
    return booking, matched_ids


def transition_booking_status(
    db: Session,
    booking: Booking,
    to_status: str,
    actor: User,
    start_otp: str | None = None,
    final_price: float | None = None,
    note: str | None = None,
) -> Booking:
    allowed = ALLOWED_TRANSITIONS.get(booking.status, set())
    if to_status not in allowed:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid status transition from '{booking.status}' to '{to_status}'",
        )

    if to_status == "in_progress":
        if start_otp != booking.start_otp:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid customer start OTP")

    if to_status == "completed":
        booking.final_price = final_price if final_price is not None else booking.estimated_price

    prev = booking.status
    booking.status = to_status
    db.add(
        BookingStatusHistory(
            booking_id=booking.id,
            from_status=prev,
            to_status=to_status,
            changed_by=actor.id,
            note=note,
        )
    )
    db.commit()
    db.refresh(booking)
    return booking
