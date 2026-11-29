from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.service import Service, ServiceCategory

router = APIRouter(prefix="/services", tags=["Services"])


@router.get("/categories")
def list_categories(db: Session = Depends(get_db)):
    categories = list(db.scalars(select(ServiceCategory).where(ServiceCategory.is_active.is_(True))).all())
    return [{"id": c.id, "name": c.name, "slug": c.slug, "icon": c.icon} for c in categories]


@router.get("")
def list_services(category_id: str | None = None, db: Session = Depends(get_db)):
    stmt = select(Service).where(Service.is_active.is_(True))
    if category_id:
        stmt = stmt.where(Service.category_id == category_id)
    services = list(db.scalars(stmt).all())
    return [
        {
            "id": s.id,
            "category_id": s.category_id,
            "name": s.name,
            "base_price": s.base_price,
            "price_unit": s.price_unit,
            "estimated_duration": s.estimated_duration,
        }
        for s in services
    ]
