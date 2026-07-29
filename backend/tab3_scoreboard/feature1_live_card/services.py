from sqlalchemy.orm import Session
from tab3_scoreboard.feature1_live_card.models import Match, MatchEvent

INITIAL_EVENTS = [
    {"minute": "54'", "detail": "M. Rashford (Goal)", "team_name": "Team Velocity", "event_type": "Goal"},
    {"minute": "42'", "detail": "K. De Bruyne (Yellow Card)", "team_name": "FC Elite", "event_type": "Yellow Card"},
    {"minute": "28'", "detail": "B. Fernandes (Goal)", "team_name": "Team Velocity", "event_type": "Goal"},
]

def seed_match(db: Session):
    if db.query(Match).count() == 0:
        match = Match(
            league="Premier League - Week 24",
            match_time="65:14",
            is_live=True,
            home_team="Team Velocity",
            home_score=2,
            home_logo="https://lh3.googleusercontent.com/aida-public/AB6AXuB7LlFSmokRR6SV7sYsZys2sVl2-X-ma27eb6sITcuV4mosJY1cPsw4krG2KuWP4BQ70ZozYLQdQBUcnBB9Yful3-k29XchpYXQ1XI6LWYtF6rkQlemzdt6e04NmJnq9nFgB0-xDDzbHsbY0Gt3JfyFeMp6_Fx3BCNkGtviDSFyRcCiNhuHvZ2Wi1b6MGOG2-Q4o-2BreexnAgrT58bvYc3PDfGTc_Z99fAHM5eMMW0rsfJJ1Zdrkjvpw",
            away_team="FC Elite",
            away_score=1,
            away_logo="https://lh3.googleusercontent.com/aida-public/AB6AXuBzKdKp7HIQLMPISiqGHXN2D85s5k7TrsBwxTlf18l_j3OihWB5c_JgI_BcVpLFDNCX3UYoTraWWEsY99ZcSci6PJ0qJyJAMRtIKH7-qHdmi5ijHOxTxekW9AHpCtulw3PkE7XLZLae1-rgpo02bAbW5yRgFSp3MZUW0VzCGpb_vTW8fVgERZJMI8ZYkr3hYELBU4GvkQ0z43z-fLk5gnVSN7gsRGgiNHdGYACO3of-mbPhN3XVYAQ1-w"
        )
        db.add(match)
        db.commit()
        db.refresh(match)

        for evt in INITIAL_EVENTS:
            event_obj = MatchEvent(match_id=match.id, **evt)
            db.add(event_obj)
        db.commit()

def get_match_info(db: Session):
    seed_match(db)
    match = db.query(Match).first()
    events = db.query(MatchEvent).filter(MatchEvent.match_id == match.id).order_by(MatchEvent.id.desc()).all()
    return match, events
