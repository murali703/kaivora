from datetime import datetime
from pydantic import BaseModel, Field


class AddressCreateRequest(BaseModel):
    label: str = "Home"
    line1: str = Field(..., min_length=5, max_length=200)
    area: str = Field(..., min_length=2, max_length=80)
    city: str = "Coimbatore"
    state: str = "Tamil Nadu"
    pincode: str = Field(..., pattern=r"^\d{6}$")
    latitude: float = 11.0168
    longitude: float = 76.9558


class BookingCreateRequest(BaseModel):
    service_id: str
    address_id: str
    booking_type: str = Field(default="instant", pattern=r"^(instant|scheduled)$")
    scheduled_at: datetime | None = None
    problem_description: str = Field(..., min_length=10, max_length=500)


class BookingStatusUpdateRequest(BaseModel):
    to_status: str
    start_otp: str | None = None
    final_price: float | None = Field(default=None, gt=0)
    note: str | None = None


class BookingResponse(BaseModel):
    id: str
    booking_number: str
    customer_id: str
    worker_id: str | None
    service_id: str
    status: str
    booking_type: str
    estimated_price: float
    final_price: float | None
    matched_worker_ids: list[str] = []
