import os
import uuid
from datetime import datetime
from typing import Optional

from fastapi import FastAPI, APIRouter, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

# Optional: load .env if present (does nothing if file missing)
try:
    from dotenv import load_dotenv
    load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), ".env"))
except Exception:
    pass

# Mongo and SendGrid are optional – the app should still boot if not configured
MONGO_URL = os.environ.get("MONGO_URL")
SENDGRID_API_KEY = os.environ.get("SENDGRID_API_KEY")
SENDGRID_FROM_EMAIL = os.environ.get("SENDGRID_FROM_EMAIL")
SENDGRID_FROM_NAME = os.environ.get("SENDGRID_FROM_NAME", "Portfolio")
CONTACT_NOTIFY_EMAIL = os.environ.get("CONTACT_NOTIFY_EMAIL")

# Initialize FastAPI
app = FastAPI(title="Portfolio API", version="1.0.0")

# CORS (allowing all for now; can be restricted via env in future)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Router with required /api prefix
api = APIRouter(prefix="/api")

# Attempt Mongo connection (async motor). If unavailable, keep None and handle gracefully.
_db_client = None
_db = None
_contacts = None

async def _init_db():
    global _db_client, _db, _contacts
    if not MONGO_URL:
        return
    try:
        from motor.motor_asyncio import AsyncIOMotorClient
        _db_client = AsyncIOMotorClient(MONGO_URL)
        # Use default database from URL; if not provided, disable to avoid hardcoding
        _db = _db_client.get_default_database()
        if _db is None:
            # No DB name in URL; leave None to comply with "do not hardcode DB names"
            return
        _contacts = _db.get_collection("contact_messages")
    except Exception:
        _db_client = None
        _db = None
        _contacts = None

@app.on_event("startup")
async def on_startup():
    await _init_db()

# SendGrid helper (lazy import)
async def send_email_notification(subject: str, html_content: str, to_email: Optional[str] = None) -> bool:
    api_key = SENDGRID_API_KEY
    sender = SENDGRID_FROM_EMAIL
    recipient = to_email or CONTACT_NOTIFY_EMAIL

    if not api_key or not sender or not recipient:
        return False

    try:
        from sendgrid import SendGridAPIClient
        from sendgrid.helpers.mail import Mail, Email

        message = Mail(
            from_email=Email(sender, SENDGRID_FROM_NAME or "Portfolio"),
            to_emails=recipient,
            subject=subject,
            html_content=html_content,
        )
        sg = SendGridAPIClient(api_key)
        resp = sg.send(message)
        return 200 <= resp.status_code < 300
    except Exception:
        return False

# Schemas
class ContactCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=80)
    email: EmailStr
    subject: str = Field(..., min_length=1, max_length=120)
    message: str = Field(..., min_length=1, max_length=2000)

class ContactOut(BaseModel):
    id: str
    name: str
    email: EmailStr
    subject: str
    message: str
    created_at: datetime

@api.get("/health")
async def health():
    return {"status": "ok"}

@api.get("/service-status")
async def service_status():
    return {
        "db_configured": bool(MONGO_URL),
        "db_connected": _db is not None,
        "email_configured": bool(SENDGRID_API_KEY and SENDGRID_FROM_EMAIL and (CONTACT_NOTIFY_EMAIL)),
    }

@api.post("/contact", response_model=ContactOut)
async def create_contact(payload: ContactCreate):
    # Ensure DB is configured and a default database exists
    if _contacts is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database is not configured. Please set MONGO_URL with a default database name.",
        )

    doc = {
        "_id": str(uuid.uuid4()),
        "name": payload.name.strip(),
        "email": str(payload.email),
        "subject": payload.subject.strip(),
        "message": payload.message.strip(),
        "created_at": datetime.utcnow(),
    }

    try:
        await _contacts.insert_one(doc)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save message: {e}")

    # Fire-and-forget email (do not block response on failures)
    try:
        message_html = doc['message'].replace('\n', '<br/>')
        html = f"""
        <div>
            <h2>New portfolio contact</h2>
            <p><strong>Name:</strong> {doc['name']}</p>
            <p><strong>Email:</strong> {doc['email']}</p>
            <p><strong>Subject:</strong> {doc['subject']}</p>
            <p><strong>Message:</strong><br/>{message_html}</p>
            <p style='font-size:12px;color:#999'>Sent at {doc['created_at'].isoformat()}Z</p>
        </div>
        """
        # Do not await heavily; but we keep it awaited here for simplicity
        await send_email_notification(subject=f"Contact: {doc['subject']}", html_content=html)
    except Exception:
        pass

    return ContactOut(
        id=doc["_id"],
        name=doc["name"],
        email=doc["email"],
        subject=doc["subject"],
        message=doc["message"],
        created_at=doc["created_at"],
    )

# Mount router
app.include_router(api)