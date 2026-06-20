from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database import engine, Base
from app.routers import auth, catalog, ai, outfits, user, render

ASSETS_DIR = Path(__file__).resolve().parent.parent.parent / "assets"

app = FastAPI(title="StyleSync API", version="1.0.0")

if ASSETS_DIR.exists():
    app.mount("/assets", StaticFiles(directory=str(ASSETS_DIR)), name="assets")


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(catalog.router)
app.include_router(ai.router)
app.include_router(outfits.router)
app.include_router(user.router)
app.include_router(render.router)


@app.get("/health")
def health():
    return {"status": "ok", "version": "1.0.0"}
