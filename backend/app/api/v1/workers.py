from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import require_role
from app.matching.engine import accept_booking_atomic
from app.models.booking import BookingRequest
from app.models.service import WorkerDocument, WorkerServiceArea, WorkerSkill
from app.models.user import User, WorkerProfile
from app.schemas.worker import (
    WorkerAvailabilityToggleRequest,
    WorkerDocumentUploadRequest,
    WorkerRegisterRequest,
)

router = APIRouter(prefix="/workers", tags=["Workers"])


def _get_worker_profile(db: Session, user_id: str) -> WorkerProfile:
    worker = db.scalar(select(WorkerProfile).where(WorkerProfile.user_id == user_id))
    if not worker:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Worker profile not found")
    return worker


@router.post("/profile")
def complete_worker_registration(
    payload: WorkerRegisterRequest,
    user: User = Depends(require_role("worker")),
    db: Session = Depends(get_db),
):
    worker = _get_worker_profile(db, user.id)
    worker.bio = payload.bio
    worker.experience_years = payload.experience_years
    worker.bank_account_number = payload.bank_account_number
    worker.bank_ifsc = payload.bank_ifsc
    worker.upi_id = payload.upi_id
    worker.verification_status = "under_review"

    for svc_id in payload.service_ids:
        db.add(WorkerSkill(worker_id=worker.id, service_id=svc_id))
    for area in payload.areas:
        db.add(WorkerServiceArea(worker_id=worker.id, area_name=area))

    db.commit()
    return {"worker_id": worker.id, "verification_status": worker.verification_status}


@router.post("/documents")
def upload_worker_document(
    payload: WorkerDocumentUploadRequest,
    user: User = Depends(require_role("worker")),
    db: Session = Depends(get_db),
):
    worker = _get_worker_profile(db, user.id)
    doc = WorkerDocument(
        worker_id=worker.id,
        document_type=payload.document_type,
        document_url=payload.document_url,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return {"id": doc.id, "status": doc.status}


@router.patch("/availability")
def toggle_availability(
    payload: WorkerAvailabilityToggleRequest,
    user: User = Depends(require_role("worker")),
    db: Session = Depends(get_db),
):
    worker = _get_worker_profile(db, user.id)
    if payload.is_online and worker.verification_status != "approved":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Worker must be admin-verified before going online",
        )
    worker.is_online = payload.is_online
    if payload.latitude is not None:
        worker.current_lat = payload.latitude
    if payload.longitude is not None:
        worker.current_lng = payload.longitude
    db.commit()
    return {"worker_id": worker.id, "is_online": worker.is_online}


@router.get("/requests")
def list_booking_requests(
    user: User = Depends(require_role("worker")),
    db: Session = Depends(get_db),
):
    worker = _get_worker_profile(db, user.id)
    reqs = list(
        db.scalars(
            select(BookingRequest).where(
                BookingRequest.worker_id == worker.id,
                BookingRequest.status == "pending",
            )
        ).all()
    )
    return [{"id": r.id, "booking_id": r.booking_id, "distance_km": r.distance_km} for r in reqs]


@router.post("/bookings/{booking_id}/accept")
def accept_booking(
    booking_id: str,
    user: User = Depends(require_role("worker")),
    db: Session = Depends(get_db),
):
    worker = _get_worker_profile(db, user.id)
    booking = accept_booking_atomic(db, booking_id=booking_id, worker=worker, actor_user_id=user.id)
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Booking already claimed by another professional or worker not verified",
        )
    return {"booking_id": booking.id, "status": booking.status, "worker_id": booking.worker_id}
