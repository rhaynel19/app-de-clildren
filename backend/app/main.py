from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, SessionLocal, engine
from app.routers import auth, content, profiles, progress, subscriptions
from app.seed import ensure_demo_data


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        ensure_demo_data(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="API modular de Trin∆lize Pequeños para estimulación infantil (1 a 5 años).",
    lifespan=lifespan,
)

origins = [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(profiles.router)
app.include_router(content.router)
app.include_router(progress.router)
app.include_router(subscriptions.router)


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "product": "Trin∆lize Pequeños",
        "company": "Trin∆lize SRL",
        "version": settings.app_version,
    }
