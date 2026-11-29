from pydantic import BaseModel, Field


class SendOtpRequest(BaseModel):
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    role: str = Field(default="customer", pattern=r"^(customer|worker)$")


class VerifyOtpRequest(BaseModel):
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    otp: str = Field(..., pattern=r"^\d{6}$")
    role: str = Field(default="customer", pattern=r"^(customer|worker)$")
    name: str | None = Field(default=None, min_length=2, max_length=100)


class AdminLoginRequest(BaseModel):
    email: str
    password: str = Field(..., min_length=6)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    role: str
    name: str
