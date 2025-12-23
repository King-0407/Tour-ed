from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import sqlite3
from datetime import datetime

app = FastAPI(title="Tour-ed Backend API")

# ---------- DATABASE ----------
conn = sqlite3.connect("toured.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS itineraries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    destination TEXT,
    trip_date TEXT,
    days INTEGER,
    time TEXT,
    status TEXT,
    created_at TEXT
)
""")
conn.commit()

# ---------- MODELS ----------
class Itinerary(BaseModel):
    destination: str
    trip_date: str
    days: int
    time: str
    status: str = "planned"   # planned | ongoing | completed


class ItineraryResponse(Itinerary):
    id: int
    created_at: str


# ---------- ROUTES ----------

@app.get("/itineraries", response_model=List[ItineraryResponse])
def get_itineraries():
    rows = cursor.execute("""
        SELECT id, destination, trip_date, days, time, status, created_at
        FROM itineraries
        ORDER BY id DESC
    """).fetchall()

    return [
        {
            "id": r[0],
            "destination": r[1],
            "trip_date": r[2],
            "days": r[3],
            "time": r[4],
            "status": r[5],
            "created_at": r[6],
        }
        for r in rows
    ]


@app.post("/itineraries")
def add_itinerary(itinerary: Itinerary):
    cursor.execute("""
        INSERT INTO itineraries
        (destination, trip_date, days, time, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        itinerary.destination,
        itinerary.trip_date,
        itinerary.days,
        itinerary.time,
        itinerary.status,
        datetime.now().isoformat()
    ))
    conn.commit()

    return {"status": "itinerary saved"}


@app.put("/itineraries/{itinerary_id}")
def update_itinerary_status(itinerary_id: int, status: str):
    cursor.execute("""
        UPDATE itineraries
        SET status = ?
        WHERE id = ?
    """, (status, itinerary_id))
    conn.commit()

    return {"status": "updated"}


@app.delete("/itineraries")
def clear_itineraries():
    cursor.execute("DELETE FROM itineraries")
    conn.commit()
    return {"status": "all itineraries cleared"}