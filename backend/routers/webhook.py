from fastapi import APIRouter, Request, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from datetime import datetime, timedelta
from .. import database, models
from ..services import chat_service

router = APIRouter(prefix="/webhook", tags=["webhook"])

@router.get("/")
async def verify_webhook(mode: str = "", token: str = "", challenge: str = ""):
    # Meta requires this for webhook verification
    if mode == "subscribe" and token == "MY_VERIFY_TOKEN":
        return int(challenge)
    return {"status": "error"}

@router.post("/")
async def whatsapp_webhook(request: Request, db: AsyncSession = Depends(database.get_db)):
    data = await request.json()
    
    try:
        entry = data['entry'][0]
        changes = entry['changes'][0]
        value = changes['value']
        
        if 'messages' in value:
            message = value['messages'][0]
            phone_number = message['from']
            msg_type = message.get('type')
            
            response_text = ""
            
            if msg_type == 'text':
                text_body = message['text']['body']
                response_text = await chat_service.process_incoming_message(
                    db, phone_number, message_text=text_body
                )
            elif msg_type == 'interactive':
                button_reply = message['interactive']['button_reply']
                btn_id = button_reply['id']
                response_text = await chat_service.process_incoming_message(
                    db, phone_number, is_interactive=True, button_id=btn_id
                )
            
            if response_text == "MENU_TRIGGER":
                return send_whatsapp_menu(phone_number)
            
            # If plain text response
            # In a real app, you would send this via the generic Meta API send_text function
            # print(f"REPLY TO {phone_number}: {response_text}")
            return {"status": "processed", "reply": response_text}
            
    except Exception as e:
        print(f"Error processing webhook: {e}")
        return {"status": "error"}

    return {"status": "received"}

def send_whatsapp_menu(to_phone):
    # Simulates sending the Interactive Message to Meta API
    menu_payload = {
        "messaging_product": "whatsapp",
        "to": to_phone,
        "type": "interactive",
        "interactive": {
            "type": "button",
            "body": {
                "text": "Welcome to Mess Assistant! Select an option:"
            },
            "action": {
                "buttons": [
                    {
                        "type": "reply",
                        "reply": {
                            "id": "cancel_meal",
                            "title": "Cancel Meal ⛔"
                        }
                    },
                    {
                        "type": "reply",
                        "reply": {
                            "id": "my_plan",
                            "title": "My Plan 📋"
                        }
                    },
                     {
                        "type": "reply",
                        "reply": {
                            "id": "month_summary",
                            "title": "Month Summary 📊"
                        }
                    }
                ]
            }
        }
    }
    # print(f"SENDING API REQUEST TO META: {menu_payload}")
    return {"status": "menu_sent", "payload": menu_payload}
