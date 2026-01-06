from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from .. import models
from datetime import datetime

async def process_incoming_message(db: AsyncSession, identifier: str, message_text: str = None, is_interactive: bool = False, button_id: str = None, is_simulation: bool = False) -> str:
    # Logic to find customer
    # If simulation, identifier might be name. If WhatsApp, it is phone.
    
    # Try finding by phone number first
    stmt = select(models.Customer).where(models.Customer.phone_number == identifier)
    result = await db.execute(stmt)
    customer = result.scalars().first()

    if not customer and is_simulation:
        # Try finding by name if simulation and not found by phone (which might be the name passed in)
        stmt_name = select(models.Customer).where(models.Customer.full_name == identifier)
        result_name = await db.execute(stmt_name)
        customer = result_name.scalars().first()

    if not customer:
        return "User not found. Please ask admin to register you first."

    if is_interactive and button_id:
        if button_id == 'cancel_meal':
             return await handle_cancellation(db, customer)
        elif button_id == 'my_plan':
             return f"Your Plan: {customer.subscription_type.value}. Active: {customer.is_active}"
        elif button_id == 'month_summary':
             return "Your summary for this month: [DATA_HERE]"

    if message_text:
        text_body = message_text.lower()
        if "hi" in text_body or "menu" in text_body:
            return "MENU_TRIGGER" # Special signal to caller to send menu
        elif "cancel" in text_body:
             return await handle_cancellation(db, customer)
        else:
             return "MENU_TRIGGER"

    return "Error: No valid input."

async def handle_cancellation(db: AsyncSession, customer: models.Customer):
    new_attendance = models.Attendance(
        customer_id=customer.id,
        status=models.AttendanceStatus.ABSENT,
        meal_type=models.MealType.LUNCH, # logic to determine meal needed
        source=models.MessageSource.MANUAL # Or generic
    )
    db.add(new_attendance)
    await db.commit()
    return "✅ Meal cancelled successfully."
