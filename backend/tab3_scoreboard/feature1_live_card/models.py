from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class Match(Base):
    __tablename__ = "matches"

    id = Column(Integer, primary_key=True, index=True)
    league = Column(String, default="Premier League - Week 24")
    match_time = Column(String, default="65:14")
    is_live = Column(Boolean, default=True)
    home_team = Column(String, default="Team Velocity")
    home_score = Column(Integer, default=2)
    home_logo = Column(String, nullable=True)
    away_team = Column(String, default="FC Elite")
    away_score = Column(Integer, default=1)
    away_logo = Column(String, nullable=True)
    
    events = relationship("MatchEvent", back_populates="match", cascade="all, delete-orphan")

class MatchEvent(Base):
    __tablename__ = "match_events"

    id = Column(Integer, primary_key=True, index=True)
    match_id = Column(Integer, ForeignKey("matches.id"))
    minute = Column(String, nullable=False) # e.g. "54'"
    detail = Column(String, nullable=False) # e.g. "M. Rashford (Goal)"
    team_name = Column(String, nullable=False) # e.g. "Team Velocity"
    event_type = Column(String, default="Goal") # "Goal", "Yellow Card", etc.

    match = relationship("Match", back_populates="events")
