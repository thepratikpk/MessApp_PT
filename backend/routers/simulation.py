from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from .. import database, schemas
from ..services import chat_service

router = APIRouter(prefix="/simulation", tags=["simulation"])

@router.post("/chat")
async def simulate_chat(message: schemas.SimulationMessage, db: AsyncSession = Depends(database.get_db)):
    """
    Simulates a chat message from a customer.
    Input: Customer Name (or ID) and Message Text.
    Output: System Response.
    """
    response = await chat_service.process_incoming_message(
        db=db,
        identifier=message.customer_name, # Can be name or phone
        message_text=message.message,
        is_simulation=True
    )
    
    if response == "MENU_TRIGGER":
        # Return a text representation of the menu options for the simulation
        return {
            "reply": "Welcome to Mess Assistant! Select an option:\n1. Cancel Meal ⛔\n2. My Plan 📋\n3. Month Summary 📊",
            "options": ["cancel_meal", "my_plan", "month_summary"] 
        }

    return {"reply": response}
