from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import require_role
from app.models.booking import Booking
from app.models.engagement import AuditLog
from app.models.finance import CommissionRecord, PlatformSetting
from app.models.user import User, WorkerProfile
from app.schemas.payment import CommissionUpdateRequest
from app.schemas.worker import WorkerVerificationDecisionRequest

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/overview")
def admin_overview(
    admin: User = Depends(require_role("admin")),
    db: Session = Depends(get_db),
):
    total_customers = db.scalar(select(func.count(User.id)).where(User.role == "customer")) or 0
    total_workers = db.scalar(select(func.count(WorkerProfile.id))) or 0
    pending_approvals = (
        db.scalar(
            select(func.count(WorkerProfile.id)).where(
                WorkerProfile.verification_status.in_(("pending", "under_review"))
            )
        )
        or 0
    )
    total_bookings = db.scalar(select(func.count(Booking.id))) or 0
    total_commission = db.scalar(select(func.coalesce(func.sum(CommissionRecord.commission_amount), 0.0))) or 0.0
    return {
        "total_customers": total_customers,
        "total_workers": total_workers,
        "pending_approvals": pending_approvals,
        "total_bookings": total_bookings,
        "total_commission_inr": round(float(total_commission), 2),
    }


@router.post("/workers/{worker_id}/verify")
def verify_worker(
    worker_id: str,
    payload: WorkerVerificationDecisionRequest,
    admin: User = Depends(require_role("admin")),
    db: Session = Depends(get_db),
):
    worker = db.get(WorkerProfile, worker_id)
    if not worker:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Worker not found")

    worker.verification_status = payload.decision
    worker.rejection_reason = payload.rejection_reason if payload.decision == "rejected" else None
    if payload.decision == "rejected":
        worker.is_online = False

    db.add(
        AuditLog(
            actor_id=admin.id,
            actor_role="admin",
            action=f"worker_verification_{payload.decision}",
            entity_type="worker_profile",
            entity_id=worker.id,
            details=payload.rejection_reason,
        )
    )
    db.commit()
    return {"worker_id": worker.id, "verification_status": worker.verification_status}


@router.put("/settings/commission")
def update_commission_rate(
    payload: CommissionUpdateRequest,
    admin: User = Depends(require_role("admin")),
    db: Session = Depends(get_db),
):
    setting = db.get(PlatformSetting, "commission_percent")
    if not setting:
        setting = PlatformSetting(key="commission_percent", value=str(payload.commission_percent), updated_by=admin.id)
        db.add(setting)
    else:
        setting.value = str(payload.commission_percent)
        setting.updated_by = admin.id

    db.add(
        AuditLog(
            actor_id=admin.id,
            actor_role="admin",
            action="commission_rate_updated",
            entity_type="platform_setting",
            entity_id="commission_percent",
            details=f"{payload.commission_percent}% - {payload.reason}",
        )
    )
    db.commit()
    return {"commission_percent": payload.commission_percent}
