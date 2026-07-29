from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional
from sqlalchemy.orm import Session
from database import get_db
from tab3_scoreboard.feature2_goal_counter.services import increment_goal

router = APIRouter(prefix="/api/match", tags=["Goal Counter"])

class GoalRequest(BaseModel):
    team: str # "home" or "away"
    player_name: Optional[str] = None

@router.patch("/goal")
def add_goal(req: GoalRequest, db: Session = Depends(get_db)):
    if req.team.lower() not in ["home", "away"]:
        raise HTTPException(status_code=400, detail="Team must be 'home' or 'away'")

    res = increment_goal(db, team=req.team, player_name=req.player_name)
    if not res:
        raise HTTPException(status_code=404, detail="No active match found")

    match, new_event = res
    return {
        "message": f"Goal added for {req.team} team!",
        "home_score": match.home_score,
        "away_score": match.away_score,
        "new_event": {
            "minute": new_event.minute,
            "detail": new_event.detail,
            "team_name": new_event.team_name,
            "event_type": new_event.event_type
        }
    }
