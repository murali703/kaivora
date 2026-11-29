from pydantic import BaseModel, Field


class PaymentInitiateRequest(BaseModel):
    booking_id: str
    method: str = Field(default="upi", pattern=r"^(upi|card|netbanking|cash)$")


class CashPaymentConfirmRequest(BaseModel):
    booking_id: str


class CommissionUpdateRequest(BaseModel):
    commission_percent: float = Field(..., ge=1.0, le=40.0)
    reason: str = Field(..., min_length=5)
