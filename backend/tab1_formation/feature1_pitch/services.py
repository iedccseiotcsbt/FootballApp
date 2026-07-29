from sqlalchemy.orm import Session
from tab1_formation.feature1_pitch.models import FormationPlayer

INITIAL_11 = [
    {"shirt_number": 1, "name": "Alisson", "position": "GK", "role_group": "Goalkeeper", "col_position": 1},
    {"shirt_number": 26, "name": "Robertson", "position": "LB", "role_group": "Defender", "col_position": 3},
    {"shirt_number": 4, "name": "Van Dijk", "position": "CB", "role_group": "Defender", "col_position": 3},
    {"shirt_number": 5, "name": "Konaté", "position": "CB", "role_group": "Defender", "col_position": 3},
    {"shirt_number": 66, "name": "Arnold", "position": "RB", "role_group": "Defender", "col_position": 3},
    {"shirt_number": 10, "name": "Mac Allister", "position": "LCM", "role_group": "Midfielder", "col_position": 6},
    {"shirt_number": 3, "name": "Endo", "position": "CDM", "role_group": "Midfielder", "col_position": 6},
    {"shirt_number": 8, "name": "Szoboszlai", "position": "RCM", "role_group": "Midfielder", "col_position": 6},
    {"shirt_number": 7, "name": "Luis Díaz", "position": "LW", "role_group": "Attacker", "col_position": 10},
    {"shirt_number": 9, "name": "Núñez", "position": "ST", "role_group": "Attacker", "col_position": 10},
    {"shirt_number": 11, "name": "Salah", "position": "RW", "role_group": "Attacker", "col_position": 10},
]

def seed_formation(db: Session):
    existing_count = db.query(FormationPlayer).count()
    if existing_count == 0:
        for p in INITIAL_11:
            player = FormationPlayer(**p)
            db.add(player)
        db.commit()

def get_formation_players(db: Session):
    seed_formation(db)
    return db.query(FormationPlayer).order_by(FormationPlayer.id).all()
