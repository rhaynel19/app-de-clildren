from fastapi import APIRouter, Depends, Query
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import jwt
from sqlalchemy.orm import Session

from app.config import settings
from app.data.emotions import EMOTION_ACTIVITIES, EMOTION_CARDS
from app.data.language import LANGUAGE_ACTIVITIES, LANGUAGE_CATEGORIES
from app.data.logic import LOGIC_GAMES
from app.data.vocabulary import VOCABULARY_CATEGORIES, VOCABULARY_WORDS
from app.database import get_db
from app.models import ParentUser

router = APIRouter(prefix="/api/content", tags=["content"])
optional_bearer = HTTPBearer(auto_error=False)


def _resolve_plan_code(
    credentials: HTTPAuthorizationCredentials | None = Depends(optional_bearer),
    db: Session = Depends(get_db),
) -> str:
    if not credentials:
        return "free"
    try:
        payload = jwt.decode(credentials.credentials, settings.secret_key, algorithms=["HS256"])
        parent = db.get(ParentUser, int(payload["sub"]))
        return parent.plan_code if parent else "free"
    except Exception:
        return "free"


def _annotate_lock(items: list[dict], plan_code: str) -> list[dict]:
    unlocked_all = plan_code in ("plus", "family")
    return [{**item, "locked": False if (unlocked_all or item.get("is_free", False)) else True} for item in items]


@router.get("/summary")
def get_content_summary():
    return {
        "counts": {
            "vocabulary_words": len(VOCABULARY_WORDS),
            "vocabulary_categories": len(VOCABULARY_CATEGORIES),
            "language_activities": len(LANGUAGE_ACTIVITIES),
            "logic_games": len(LOGIC_GAMES),
            "memory_and_association_games": len([g for g in LOGIC_GAMES if g["kind"] in ("memory", "association")]),
            "emotion_cards": len(EMOTION_CARDS),
            "emotion_activities": len(EMOTION_ACTIVITIES),
        },
        "age_levels": [
            {
                "level": 1,
                "age_years": 1,
                "label": "Nivel 1 · Primeros sonidos",
                "focus": "Reconocimiento acompañado de objetos, gestos y palabras muy sencillas.",
            },
            {
                "level": 1,
                "age_years": 2,
                "label": "Nivel 1 · Exploración cotidiana",
                "focus": "Vocabulario básico, asociaciones visuales e instrucciones breves.",
            },
            {
                "level": 1,
                "age_years": 3,
                "label": "Nivel 1 · 3 años",
                "focus": "Reconocimiento de imágenes, vocabulario cotidiano, sonidos e instrucciones simples.",
            },
            {
                "level": 2,
                "age_years": 4,
                "label": "Nivel 2 · 4 años",
                "focus": "Identificación y descripción, comprensión de preguntas, frases y secuencias.",
            },
            {
                "level": 3,
                "age_years": 5,
                "label": "Nivel 3 · 5 años",
                "focus": "Narración de historias, comprensión de situaciones, vocabulario amplio y razonamiento.",
            },
        ],
    }


@router.get("/vocabulary")
def get_vocabulary(
    category: str | None = Query(default=None),
    level: int | None = Query(default=None, ge=1, le=3),
    plan_code: str = Depends(_resolve_plan_code),
):
    items = VOCABULARY_WORDS
    if category:
        items = [w for w in items if w["category"] == category]
    if level is not None:
        items = [w for w in items if w["level"] <= level]

    return {
        "categories": VOCABULARY_CATEGORIES,
        "total": len(items),
        "words": _annotate_lock(items, plan_code),
    }


@router.get("/language")
def get_language_activities(
    activity_type: str | None = Query(default=None),
    level: int | None = Query(default=None, ge=1, le=3),
    plan_code: str = Depends(_resolve_plan_code),
):
    items = LANGUAGE_ACTIVITIES
    if activity_type:
        items = [a for a in items if a["type"] == activity_type]
    if level is not None:
        items = [a for a in items if a["level"] <= level]

    return {
        "categories": LANGUAGE_CATEGORIES,
        "total": len(items),
        "activities": _annotate_lock(items, plan_code),
    }


@router.get("/logic")
def get_logic_games(
    kind: str | None = Query(default=None),
    level: int | None = Query(default=None, ge=1, le=3),
    plan_code: str = Depends(_resolve_plan_code),
):
    items = LOGIC_GAMES
    if kind:
        items = [g for g in items if g["kind"] == kind]
    if level is not None:
        items = [g for g in items if g["level"] <= level]

    return {
        "total": len(items),
        "games": _annotate_lock(items, plan_code),
    }


@router.get("/emotions")
def get_emotions_content(
    level: int | None = Query(default=None, ge=1, le=3),
    plan_code: str = Depends(_resolve_plan_code),
):
    activities = EMOTION_ACTIVITIES
    if level is not None:
        activities = [a for a in activities if a["level"] <= level]

    return {
        "emotions": _annotate_lock(EMOTION_CARDS, plan_code),
        "activities": _annotate_lock(activities, plan_code),
    }


@router.get("/library")
def get_activity_library(
    module: str | None = Query(default=None),
    level: int | None = Query(default=None, ge=1, le=3),
    plan_code: str = Depends(_resolve_plan_code),
):
    catalog: list[dict] = []

    for cat in VOCABULARY_CATEGORIES:
        cat_words = [w for w in VOCABULARY_WORDS if w["category"] == cat["id"]]
        catalog.append(
            {
                "id": f"vocab-{cat['id']}",
                "module": "vocabulary",
                "module_label": "Mi primer vocabulario",
                "title": f"Palabras: {cat['name']}",
                "category": cat["id"],
                "level": 1,
                "is_free": any(w["is_free"] for w in cat_words),
                "route": f"/kid/vocabulary?category={cat['id']}",
                "count_label": f"{len(cat_words)} palabras",
            }
        )

    for act in LANGUAGE_ACTIVITIES:
        catalog.append(
            {
                "id": act["id"],
                "module": "language",
                "module_label": "Hablo y me expreso",
                "title": act["title"],
                "category": act["type"],
                "level": act["level"],
                "is_free": act["is_free"],
                "route": f"/kid/language?activity={act['id']}",
                "count_label": "Ejercicio guiado",
            }
        )

    for game in LOGIC_GAMES:
        catalog.append(
            {
                "id": game["id"],
                "module": "logic",
                "module_label": "Pienso y descubro",
                "title": game["title"],
                "category": game["kind"],
                "level": game["level"],
                "is_free": game["is_free"],
                "route": f"/kid/logic?game={game['id']}",
                "count_label": "Juego interactivo",
            }
        )

    for emo in EMOTION_ACTIVITIES:
        catalog.append(
            {
                "id": emo["id"],
                "module": "emotions",
                "module_label": "Mis emociones",
                "title": emo["title"],
                "category": emo["kind"],
                "level": emo["level"],
                "is_free": emo["is_free"],
                "route": f"/kid/emotions?activity={emo['id']}",
                "count_label": "Educación emocional",
            }
        )

    if module:
        catalog = [item for item in catalog if item["module"] == module]
    if level is not None:
        catalog = [item for item in catalog if item["level"] <= level]

    return {"total": len(catalog), "items": _annotate_lock(catalog, plan_code)}
