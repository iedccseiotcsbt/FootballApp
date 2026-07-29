from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from tab2_squad.feature1_squad_list.services import get_squad_list

router = APIRouter(prefix="/api/squad", tags=["Squad List"])

@router.get("")
def get_squad(db: Session = Depends(get_db)):
    squad = get_squad_list(db)
    return {
        "registered_count": len(squad),
        "total_count": 24,
        "squad_fitness": "84%",
        "performance_status": "Peak Performance",
        "session_location": "London Stadium North",
        "players": squad
    }
