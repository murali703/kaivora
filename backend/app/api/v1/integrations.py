from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import get_current_user, require_role
from app.core.ws_manager import ws_manager
from app.integrations.providers import MapsService, StorageService, integration_health_summary
from app.models.booking import Booking
from app.models.engagement import Conversation, Message, Notification
from app.models.service import WorkerLocationUpdate
from app.models.user import User, WorkerProfile

router = APIRouter(prefix="/integrations", tags=["Integrations & Realtime"])


class MapsEstimateRequest(BaseModel):
    origin_area: str | None = None
    dest_area: str | None = None
    origin_lat: float | None = None
    origin_lng: float | None = None
    dest_lat: float | None = None
    dest_lng: float | None = None


class LocationUpdatePayload(BaseModel):
    latitude: float
    longitude: float


class ChatMessagePayload(BaseModel):
    content: str


@router.get("/status")
def get_integrations_status():
    return integration_health_summary()


@router.post("/maps/estimate")
async def estimate_route(payload: MapsEstimateRequest):
    o_lat, o_lng = (
        (payload.origin_lat, payload.origin_lng)
        if payload.origin_lat is not None and payload.origin_lng is not None
        else MapsService.geocode_area(payload.origin_area or "Gandhipuram")
    )
    d_lat, d_lng = (
        (payload.dest_lat, payload.dest_lng)
        if payload.dest_lat is not None and payload.dest_lng is not None
        else MapsService.geocode_area(payload.dest_area or "RS Puram")
    )
    return await MapsService.estimate_distance_eta(o_lat, o_lng, d_lat, d_lng)


@router.post("/storage/upload")
async def upload_file(
    folder: str = Form(default="documents"),
    file: UploadFile = File(...),
    user: User = Depends(get_current_user),
):
    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, detail="File exceeds 5MB limit")
    return StorageService.save_upload(file.filename or "upload.bin", content, folder=folder)


@router.get("/notifications")
def list_my_notifications(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    items = list(
        db.scalars(
            select(Notification).where(Notification.user_id == user.id).order_by(Notification.created_at.desc())
        ).all()
    )
    return [
        {
            "id": n.id,
            "title": n.title,
            "body": n.body,
            "type": n.notif_type,
            "is_read": n.is_read,
            "created_at": n.created_at.isoformat(),
        }
        for n in items
    ]


@router.post("/bookings/{booking_id}/location")
async def push_worker_location(
    booking_id: str,
    payload: LocationUpdatePayload,
    worker_user: User = Depends(require_role("worker")),
    db: Session = Depends(get_db),
):
    worker = db.scalar(select(WorkerProfile).where(WorkerProfile.user_id == worker_user.id))
    booking = db.get(Booking, booking_id)
    if not worker or not booking or booking.worker_id != worker.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not assigned to this booking")

    worker.current_lat = payload.latitude
    worker.current_lng = payload.longitude
    db.add(
        WorkerLocationUpdate(
            worker_id=worker.id,
            booking_id=booking.id,
            latitude=payload.latitude,
            longitude=payload.longitude,
        )
    )
    db.commit()

    await ws_manager.broadcast(
        booking.id,
        {
            "type": "worker_location",
            "booking_id": booking.id,
            "worker_id": worker.id,
            "latitude": payload.latitude,
            "longitude": payload.longitude,
        },
    )
    return {"status": "broadcasted"}


@router.post("/bookings/{booking_id}/messages")
async def send_booking_message(
    booking_id: str,
    payload: ChatMessagePayload,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    booking = db.get(Booking, booking_id)
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")

    conv = db.scalar(select(Conversation).where(Conversation.booking_id == booking.id))
    if not conv:
        conv = Conversation(
            booking_id=booking.id,
            customer_id=booking.customer_id,
            worker_id=booking.worker_id or "unassigned",
        )
        db.add(conv)
        db.flush()

    msg = Message(conversation_id=conv.id, sender_id=user.id, content=payload.content)
    db.add(msg)
    db.commit()
    db.refresh(msg)

    event = {
        "type": "chat_message",
        "booking_id": booking.id,
        "message_id": msg.id,
        "sender_id": user.id,
        "sender_name": user.name,
        "content": msg.content,
        "created_at": msg.created_at.isoformat(),
    }
    await ws_manager.broadcast(booking.id, event)
    return event
