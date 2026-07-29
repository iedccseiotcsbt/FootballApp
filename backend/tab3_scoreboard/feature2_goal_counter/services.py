import random
from sqlalchemy.orm import Session
from tab3_scoreboard.feature1_live_card.models import Match, MatchEvent

def increment_goal(db: Session, team: str, player_name: str = None):
    match = db.query(Match).first()
    if not match:
        return None

    minute_val = random.randint(66, 90)
    minute_str = f"{minute_val}'"

    if team.lower() == "home":
        match.home_score += 1
        scoring_team = match.home_team
        scorer = player_name or "M. Rashford"
    else:
        match.away_score += 1
        scoring_team = match.away_team
        scorer = player_name or "E. Haaland"

    new_event = MatchEvent(
        match_id=match.id,
        minute=minute_str,
        detail=f"{scorer} (Goal)",
        team_name=scoring_team,
        event_type="Goal"
    )
    db.add(new_event)
    db.commit()
    db.refresh(match)
    return match, new_event
