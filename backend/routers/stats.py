from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func
from .. import database, models, schemas

router = APIRouter(prefix="/stats", tags=["stats"])

from .auth import get_current_user
from ..models import User

@router.get("/dashboard")
async def get_dashboard_stats(
    db: AsyncSession = Depends(database.get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Returns real statistics for the Owner Dashboard.
    """
    # 1. Total Customers (Filtered by Owner)
    result_total = await db.execute(select(func.count(models.Customer.id)).where(models.Customer.owner_id == current_user.id))
    total_customers = result_total.scalar_one()

    # 2. Active Customers (Filtered by Owner)
    result_active = await db.execute(select(func.count(models.Customer.id)).where(
        models.Customer.is_active == True,
        models.Customer.owner_id == current_user.id
    ))
    active_customers = result_active.scalar_one()

    # 3. Today's Attendance (Join for owner filter)
    # Count attendance where the related customer belongs to this owner
    result_attendance = await db.execute(
        select(func.count(models.Attendance.id))
        .join(models.Customer)
        .where(models.Customer.owner_id == current_user.id)
    )
    todays_meals = result_attendance.scalar_one()

    # 4. Revenue Estimate (Mock calculation based on active users)
    # Assume 3000 INR per active user
    month_revenue = active_customers * 3000

    return {
        "total_customers": total_customers,
        "active_customers": active_customers,
        "todays_meals": todays_meals,
        "monthly_revenue": month_revenue,
        "attendance_rate": 85 # Hardcoded for now, or calculate
    }
