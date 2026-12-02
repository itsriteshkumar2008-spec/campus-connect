from pathlib import Path
from uuid import UUID

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .supabase_client import supabase

ROOT = Path(__file__).resolve().parents[2]
app = FastAPI(title="CampusConnect API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/events")
def list_events():
    try:
        result = supabase.table("events").select("*").order("title").execute()
        return result.data or []
    except Exception as exc:
        raise HTTPException(status_code=503, detail="Could not load events. Check the Supabase connection.") from exc


@app.get("/api/users/{user_id}/registrations")
def list_registrations(user_id: UUID):
    try:
        user = supabase.table("users").select("id").eq("id", str(user_id)).eq("role", "student").execute()
        if not user.data:
            raise HTTPException(status_code=404, detail="Student account was not found.")
        result = supabase.table("registrations").select("id,user_id,event_id,created_at").eq("user_id", str(user_id)).execute()
        return result.data or []
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=503, detail="Could not load registrations. Check the Supabase connection.") from exc


@app.post("/api/events/{event_id}/register", status_code=201)
def register(event_id: UUID, user_id: UUID):
    try:
        user = supabase.table("users").select("id").eq("id", str(user_id)).eq("role", "student").execute()
        if not user.data:
            raise HTTPException(status_code=404, detail="Student account was not found.")
        event = supabase.table("events").select("id,capacity,status").eq("id", str(event_id)).execute()
        if not event.data:
            raise HTTPException(status_code=404, detail="Event was not found.")
        event = event.data[0]
        if event["status"] != "open":
            raise HTTPException(status_code=409, detail="Registration for this event is closed.")
        current = supabase.table("registrations").select("id", count="exact").eq("event_id", str(event_id)).execute()
        if (current.count or 0) >= event["capacity"]:
            raise HTTPException(status_code=409, detail="This event is full.")
        result = supabase.table("registrations").insert({"user_id": str(user_id), "event_id": str(event_id)}).execute()
        return result.data[0] if result.data else {"user_id": str(user_id), "event_id": str(event_id)}
    except HTTPException:
        raise
    except Exception as exc:
        # The unique constraint prevents duplicate registrations; report it clearly.
        if "duplicate" in str(exc).lower() or "23505" in str(exc):
            raise HTTPException(status_code=409, detail="You are already registered for this event.") from exc
        raise HTTPException(status_code=503, detail="Could not register. Check the Supabase connection.") from exc


@app.delete("/api/events/{event_id}/register")
def unregister(event_id: UUID, user_id: UUID):
    try:
        result = supabase.table("registrations").delete().eq("event_id", str(event_id)).eq("user_id", str(user_id)).execute()
        return {"deleted": bool(result.data)}
    except Exception as exc:
        raise HTTPException(status_code=503, detail="Could not cancel registration.") from exc


FRONTEND_DIST = ROOT / "frontend" / "dist"
if FRONTEND_DIST.exists():
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")
