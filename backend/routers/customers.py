from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from .. import database, models, schemas

router = APIRouter(prefix="/customers", tags=["customers"])

from .auth import get_current_user
from ..models import User

@router.post("/", response_model=schemas.CustomerResponse)
async def create_customer(
    customer: schemas.CustomerCreate, 
    db: AsyncSession = Depends(database.get_db),
    current_user: User = Depends(get_current_user)
):
    # Auto-assign owner
    db_customer = models.Customer(**customer.dict(), owner_id=current_user.id)
    db.add(db_customer)
    await db.commit()
    await db.refresh(db_customer)
    return db_customer

@router.get("/", response_model=List[schemas.CustomerResponse])
async def read_customers(
    skip: int = 0, 
    limit: int = 100, 
    db: AsyncSession = Depends(database.get_db),
    current_user: User = Depends(get_current_user)
):
    # Filter by owner_id
    result = await db.execute(select(models.Customer).filter(models.Customer.owner_id == current_user.id).offset(skip).limit(limit))
    return result.scalars().all()
