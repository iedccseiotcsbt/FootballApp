from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional
from sqlalchemy.orm import Session
from database import get_db
from tab2_squad.feature2_add_player.services import add_squad_player

router = APIRouter(prefix="/api/squad", tags=["Add Player"])

class AddPlayerRequest(BaseModel):
    name: str
    position: str
    shirt_number: int
    image_url: Optional[str] = None

@router.post("")
def create_player(player_data: AddPlayerRequest, db: Session = Depends(get_db)):
    if not player_data.name.strip():
        raise HTTPException(status_code=400, detail="Player name is required.")
    
    player = add_squad_player(
        db,
        name=player_data.name.strip(),
        position=player_data.position,
        shirt_number=player_data.shirt_number,
        image_url=player_data.image_url
    )
    return {
        "message": "Player added successfully",
        "player": player
    }
