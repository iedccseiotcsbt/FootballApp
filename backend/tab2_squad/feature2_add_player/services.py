import random
from sqlalchemy.orm import Session
from tab2_squad.feature1_squad_list.models import SquadPlayer

def add_squad_player(db: Session, name: str, position: str, shirt_number: int, image_url: str = None):
    # Generate unique player code #P-XXXX
    code_num = random.randint(100, 999)
    player_code = f"#P-0{code_num}"
    
    new_player = SquadPlayer(
        player_code=player_code,
        name=name,
        position=position.upper(),
        shirt_number=shirt_number,
        image_url=image_url
    )
    db.add(new_player)
    db.commit()
    db.refresh(new_player)
    return new_player
