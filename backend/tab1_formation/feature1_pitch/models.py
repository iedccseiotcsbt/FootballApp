from sqlalchemy import Column, Integer, String, Float
from database import Base

class FormationPlayer(Base):
    __tablename__ = "formation_players"

    id = Column(Integer, primary_key=True, index=True)
    shirt_number = Column(Integer, nullable=False)
    name = Column(String, nullable=False)
    position = Column(String, nullable=False)  # GK, LB, CB, RB, LCM, CDM, RCM, LW, ST, RW
    role_group = Column(String, nullable=False) # Goalkeeper, Defender, Midfielder, Attacker
    col_position = Column(Integer, default=1)   # Visual column alignment 1..12
