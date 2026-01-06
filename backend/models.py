from sqlalchemy import Column, Integer, String, Boolean, Date, ForeignKey, Enum, DateTime, Float
from sqlalchemy.orm import relationship
import enum
from datetime import datetime
import uuid
from .database import Base

class MealType(str, enum.Enum):
    LUNCH = "LUNCH"
    DINNER = "DINNER"
    BOTH = "BOTH"

class AttendanceStatus(str, enum.Enum):
    PRESENT = "PRESENT"
    ABSENT = "ABSENT" # Leave marked
    UNEXCUSED = "UNEXCUSED"

class MessageSource(str, enum.Enum):
    WHATSAPP = "WHATSAPP"
    MANUAL = "MANUAL"

class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    # Storing WhatsApp ID (phone number) as unique key
    phone_number = Column(String, unique=True, index=True) 
    full_name = Column(String)
    subscription_type = Column(Enum(MealType), default=MealType.BOTH)
    is_active = Column(Boolean, default=True)
    owner_id = Column(Integer, ForeignKey("users.id")) # Link to Owner
    
    attendance = relationship("Attendance", back_populates="customer")
    owner = relationship("User", back_populates="customers")

class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"))
    date = Column(Date, default=datetime.utcnow().date)
    meal_type = Column(Enum(MealType))
    status = Column(Enum(AttendanceStatus), default=AttendanceStatus.PRESENT)
    source = Column(Enum(MessageSource), default=MessageSource.WHATSAPP)
    
    customer = relationship("Customer", back_populates="attendance")

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)

    customers = relationship("Customer", back_populates="owner")
