from sqlalchemy.orm import Session
from tab2_squad.feature1_squad_list.models import SquadPlayer

INITIAL_SQUAD = [
    {
        "player_code": "#P-0112",
        "name": "Marcus Rashford",
        "position": "STRIKER",
        "shirt_number": 10,
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuC7R3gyUC7JhjyrO_myiDqIuiOVgu1n_PyCFtySV2xEbUY-x6k5Mtg2wDiBdMgcR0Gsf7OYX1dAwhHySG3pasn7xK9h_QVwXIG7zK6CdhymLAi4j133NufyQyDwDjc15C-33ys-lNMnzkCnK9ZiqhnTMXzDa1S8gs3jbHlgh9G9sQyz7wAWacNYIu6s4DTX73gyQOQmfPM-lMSTusGQLLvuZ4SJN09GFDw_bGjfl-aEzNzw2S7Q-UT8qw"
    },
    {
        "player_code": "#P-0115",
        "name": "Bruno Fernandes",
        "position": "MIDFIELDER",
        "shirt_number": 8,
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuBbInZbG-lyx5GQEiW7ojglhFkwI4mZt1e-G_ol7XqiXswRRIv3YAUV21cN-QnRyHbJw9SKwKUgjwmYHFr3_szVp7dXgLlO23NT3PR7lpCr0hwkyV1Lu8rM8OYoPSEty28athSutsjOW5JTcAQUPD1hO7bj9au6tF0zBuFl82Bko3mXiz4PEOXdSyRsyEPI4WNC1GT65Cr1rtVDQw1SXqs4RY6RmyyleGKDal59cEjY2wqapmtjVkRKaA"
    },
    {
        "player_code": "#P-0120",
        "name": "Luke Shaw",
        "position": "DEFENDER",
        "shirt_number": 23,
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuDa8rKcfrztdJ_goAbzJ6xh83Ud_TCxk_seikSC-4vVeeSMDZ2TjEOdR8UzcxRglEBSYkBMfMgfjiYdw0w8wri6QHabFpttC3NDpp-B7vQf-rsGrtblMBTaUctVcc5w8oKQMxrkHigUmgcUzSHpCr2ccQS-ZvIwuiK7qIKgI8Ax2M3NSRP7gm0vS3uSt766_D0Fr50uXiXCc1zY9NtFswNwbm77mJdCAPD2P8bSd-5VDyDo6c09JN9URQ"
    },
    {
        "player_code": "#P-0128",
        "name": "André Onana",
        "position": "GOALKEEPER",
        "shirt_number": 24,
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuBdDGxTZmvE8TUFmudUal7EiSSUod2Rofr_B8lOM6Zg-shqhsDXzA1MPkAteiKfWt_fMQg8CCWRKZAPr78gzcYv1gHUJl56ld9ySkfrRynpTVd6ViPRt-U9aQg_-6Dmn9g3HXqiG4rMeHxDJGF3rS0fkBtvQIEGEsMLdw_cSEWgjLVr3xk2DV6eQJLAOg2L9MjbBVyKztEgi076g1orSfekK0_4VBJGSmMxJgBAPzrmx2ymp1WUQgA8PA"
    }
]

def seed_squad(db: Session):
    if db.query(SquadPlayer).count() == 0:
        for item in INITIAL_SQUAD:
            p = SquadPlayer(**item)
            db.add(p)
        db.commit()

def get_squad_list(db: Session):
    seed_squad(db)
    return db.query(SquadPlayer).order_by(SquadPlayer.id.asc()).all()
