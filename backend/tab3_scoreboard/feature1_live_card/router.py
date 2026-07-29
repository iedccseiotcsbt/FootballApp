from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from tab3_scoreboard.feature1_live_card.services import get_match_info

router = APIRouter(prefix="/api/match", tags=["Scoreboard Live Card"])

@router.get("")
def get_match(db: Session = Depends(get_db)):
    match, events = get_match_info(db)
    return {
        "id": match.id,
        "league": match.league,
        "match_time": match.match_time,
        "is_live": match.is_live,
        "home_team": match.home_team,
        "home_score": match.home_score,
        "home_logo": match.home_logo,
        "away_team": match.away_team,
        "away_score": match.away_score,
        "away_logo": match.away_logo,
        "events": events,
        "feed_key": "XRT-77-BND-LIVE",
        "stadium": {
            "status": "STADIUM ACTIVE",
            "attendance": 54203,
            "pitch_temp": "18°C"
        }
    }
