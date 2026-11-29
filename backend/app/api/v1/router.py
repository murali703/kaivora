from fastapi import APIRouter
from app.api.v1 import admin, auth, bookings, integrations, payments, services, workers, ws

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(services.router)
api_router.include_router(bookings.router)
api_router.include_router(workers.router)
api_router.include_router(payments.router)
api_router.include_router(admin.router)
api_router.include_router(integrations.router)
api_router.include_router(ws.router)
