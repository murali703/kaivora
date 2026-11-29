import math
from dataclasses import dataclass
from sqlalchemy import and_, select, update
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.booking import Booking, BookingRequest, BookingStatusHistory
from app.models.service import WorkerServiceArea, WorkerSkill
from app.models.user import Address, WorkerProfile

ACTIVE_BOOKING_STATUSES = ("accepted", "worker_arriving", "in_progress")


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371.0
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


@dataclass
class RankedWorker:
    worker: WorkerProfile
    distance_km: float
    score: float


def find_and_rank_workers(
    db: Session,
    service_id: str,
    address: Address,
    radius_km: float = settings.DEFAULT_SEARCH_RADIUS_KM,
    limit: int = 10,
) -> list[RankedWorker]:
    # Workers who are verified, online, and have the requested skill
    stmt = (
        select(WorkerProfile)
        .join(WorkerSkill, WorkerSkill.worker_id == WorkerProfile.id)
        .where(
            and_(
                WorkerProfile.verification_status == "approved",
                WorkerProfile.is_online.is_(True),
                WorkerSkill.service_id == service_id,
            )
        )
    )
    candidates = list(db.scalars(stmt).all())
    if not candidates:
        return []

    # Exclude workers currently on an active conflicting booking
    busy_worker_ids = set(
        db.scalars(
            select(Booking.worker_id).where(
                and_(
                    Booking.worker_id.is_not(None),
                    Booking.status.in_(ACTIVE_BOOKING_STATUSES),
                )
            )
        ).all()
    )

    ranked: list[RankedWorker] = []
    for worker in candidates:
        if worker.id in busy_worker_ids:
            continue

        areas = list(
            db.scalars(select(WorkerServiceArea).where(WorkerServiceArea.worker_id == worker.id)).all()
        )
        area_names = {a.area_name.lower() for a in areas}
        covers_area = address.area.lower() in area_names

        w_lat = worker.current_lat if worker.current_lat is not None else (areas[0].center_lat if areas else 11.0168)
        w_lng = worker.current_lng if worker.current_lng is not None else (areas[0].center_lng if areas else 76.9558)
        dist = round(haversine_km(address.latitude, address.longitude, w_lat, w_lng), 2)

        if not covers_area and dist > radius_km:
            continue

        # Composite ranking: closer distance, higher rating, higher reliability
        distance_score = max(0.0, 1.0 - (dist / max(radius_km, 1.0)))
        rating_score = (worker.rating or 5.0) / 5.0
        reliability_score = worker.reliability_score or 1.0
        total_score = round((distance_score * 0.45) + (rating_score * 0.35) + (reliability_score * 0.20), 4)

        ranked.append(RankedWorker(worker=worker, distance_km=dist, score=total_score))

    ranked.sort(key=lambda item: item.score, reverse=True)
    return ranked[:limit]


def dispatch_booking_requests(db: Session, booking: Booking, ranked_workers: list[RankedWorker]) -> list[str]:
    matched_ids: list[str] = []
    for item in ranked_workers:
        req = BookingRequest(
            booking_id=booking.id,
            worker_id=item.worker.id,
            status="pending",
            rank_score=item.score,
            distance_km=item.distance_km,
        )
        db.add(req)
        matched_ids.append(item.worker.id)

    if matched_ids:
        booking.status = "searching"
        db.add(
            BookingStatusHistory(
                booking_id=booking.id,
                from_status="requested",
                to_status="searching",
                changed_by="system",
                note=f"Dispatched to {len(matched_ids)} nearby verified workers",
            )
        )
    db.flush()
    return matched_ids


def accept_booking_atomic(db: Session, booking_id: str, worker: WorkerProfile, actor_user_id: str) -> Booking | None:
    if worker.verification_status != "approved":
        return None

    # Atomic conditional update ensures only ONE worker can ever claim this booking
    result = db.execute(
        update(Booking)
        .where(
            and_(
                Booking.id == booking_id,
                Booking.worker_id.is_(None),
                Booking.status.in_(("requested", "searching")),
            )
        )
        .values(worker_id=worker.id, status="accepted")
    )
    if result.rowcount != 1:
        db.rollback()
        return None

    # Mark winning request accepted & others expired
    db.execute(
        update(BookingRequest)
        .where(and_(BookingRequest.booking_id == booking_id, BookingRequest.worker_id == worker.id))
        .values(status="accepted")
    )
    db.execute(
        update(BookingRequest)
        .where(and_(BookingRequest.booking_id == booking_id, BookingRequest.worker_id != worker.id))
        .values(status="expired")
    )
    db.add(
        BookingStatusHistory(
            booking_id=booking_id,
            from_status="searching",
            to_status="accepted",
            changed_by=actor_user_id,
            note=f"Accepted by worker {worker.id}",
        )
    )
    db.commit()
    return db.get(Booking, booking_id)
