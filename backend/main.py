import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base, SessionLocal

# Import routers from feature packages
from tab1_formation.feature1_pitch.router import router as formation_router
from tab1_formation.feature1_pitch.services import seed_formation

from tab2_squad.feature1_squad_list.router import router as squad_list_router
from tab2_squad.feature1_squad_list.services import seed_squad

from tab2_squad.feature2_add_player.router import router as squad_add_router

from tab3_scoreboard.feature1_live_card.router import router as match_live_router
from tab3_scoreboard.feature1_live_card.services import seed_match

from tab3_scoreboard.feature2_goal_counter.router import router as match_goal_router

# Auto-create tables on startup via SQLAlchemy
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Elite Analytics API",
    description="Full-stack Sports Performance & Tactical Analytics Backend",
    version="2.4.0"
)

# Enable CORS for all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Seed database on startup
@app.on_event("startup")
def on_startup():
    db = SessionLocal()
    try:
        seed_formation(db)
        seed_squad(db)
        seed_match(db)
    finally:
        db.close()

# Include feature routers
app.include_router(formation_router)
app.include_router(squad_list_router)
app.include_router(squad_add_router)
app.include_router(match_live_router)
app.include_router(match_goal_router)

@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "Elite Analytics FastAPI", "version": "2.4.0"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
