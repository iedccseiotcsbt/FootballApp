from sqlalchemy import Column, Integer, String
from database import Base

class SquadPlayer(Base):
    __tablename__ = "squad_players"

    id = Column(Integer, primary_key=True, index=True)
    player_code = Column(String, unique=True, index=True)
    name = Column(String, nullable=False)
    position = Column(String, nullable=False) # STRIKER, MIDFIELDER, DEFENDER, GOALKEEPER
    shirt_number = Column(Integer, nullable=False)
    image_url = Column(String, nullable=True)
