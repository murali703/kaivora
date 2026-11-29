from pydantic import BaseModel, Field


class WorkerRegisterRequest(BaseModel):
    bio: str = Field(..., min_length=15, max_length=400)
    experience_years: int = Field(..., ge=0, le=50)
    service_ids: list[str] = Field(..., min_length=1)
    areas: list[str] = Field(..., min_length=1)
    bank_account_number: str = Field(..., pattern=r"^\d{9,18}$")
    bank_ifsc: str = Field(..., pattern=r"^[A-Z]{4}0[A-Z0-9]{6}$")
    upi_id: str | None = None


class WorkerDocumentUploadRequest(BaseModel):
    document_type: str = Field(..., pattern=r"^(aadhaar|pan|driving_license|skill_certificate)$")
    document_url: str = Field(..., min_length=5, max_length=500)


class WorkerAvailabilityToggleRequest(BaseModel):
    is_online: bool
    latitude: float | None = None
    longitude: float | None = None


class WorkerVerificationDecisionRequest(BaseModel):
    decision: str = Field(..., pattern=r"^(approved|rejected)$")
    rejection_reason: str | None = None
