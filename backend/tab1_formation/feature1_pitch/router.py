from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from tab1_formation.feature1_pitch.services import get_formation_players

router = APIRouter(prefix="/api/formation", tags=["Formation"])

@router.get("")
def get_formation(db: Session = Depends(get_db)):
    players = get_formation_players(db)
    return {
        "formation": "4-3-3 Attack",
        "last_sync": "2m ago",
        "attacking_efficiency": 84,
        "efficiency_change": "+12%",
        "notes": [
            "High defensive line active. Watch for counter-attacks on Arnold's wing.",
            "Salah staying wide to pull wing-backs."
        ],
        "players": players
    }
