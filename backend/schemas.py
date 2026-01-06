from pydantic import BaseModel
from typing import Optional
from datetime import date
from .models import MealType, AttendanceStatus

class CustomerBase(BaseModel):
    phone_number: str
    full_name: str
    subscription_type: MealType

class CustomerCreate(CustomerBase):
    pass

class CustomerResponse(CustomerBase):
    id: int
    is_active: bool

    class Config:
        orm_mode = True

class AttendanceBase(BaseModel):
    date: date
    meal_type: MealType
    status: AttendanceStatus

class WebhookMessage(BaseModel):
    # Simplified schema for incoming WhatsApp webhook payload
    object: str
    entry: list

class SimulationMessage(BaseModel):
    customer_name: str
    message: str

class UserBase(BaseModel):
    username: str
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True
