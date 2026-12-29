from collections import Counter
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import ActivityLog, BadgeUnlock, ChildProfile, ParentUser, WordProgress
from app.schemas import (
    ActivityCompletionRequest,
    ActivityLogOut,
    BadgeOut,
    WordPracticeRequest,
    WordProgressOut,
)
from app.security import get_current_parent

router = APIRouter(prefix="/api/progress", tags=["progress"])

MODULE_LABELS = {
    "vocabulary": "Mi primer vocabulario",
    "language": "Hablo y me expreso",
    "logic": "Pienso y descubro",
    "emotions": "Mis emociones",
}

BADGE_CATALOG = [
    ("primer-paso", "Primer Paso con Trina", "Completaste tu primera actividad educativa jugando."),
    ("explorador-palabras", "Explorador de Palabras", "Practicaste 5 o más palabras nuevas en español."),
    ("coleccionista-20", "Gran Vocabulario", "Exploraste 20 palabras ilustradas junto a Trina."),
    ("hablante-curioso", "Voz Creativa", "Completaste 3 actividades de Hablo y me expreso."),
    ("mente-despierta", "Mente Despierta", "Resolviste 3 retos de Pienso y descubro."),
    ("corazon-amable", "Corazón Amable", "Practicaste empatía y emociones con Trina."),
]


def _verify_child(child_id: int, parent_id: int, db: Session) -> ChildProfile:
    child = db.get(ChildProfile, child_id)
    if not child or child.parent_id != parent_id:
        raise HTTPException(status_code=404, detail="Perfil infantil no encontrado.")
    return child


def _unlock_badge_if_needed(db: Session, child_id: int, badge_code: str) -> BadgeUnlock | None:
    existing = db.scalar(
        select(BadgeUnlock).where(BadgeUnlock.child_id == child_id, BadgeUnlock.badge_code == badge_code)
    )
    if existing:
        return None
    meta = next((b for b in BADGE_CATALOG if b[0] == badge_code), None)
    if not meta:
        return None
    badge = BadgeUnlock(child_id=child_id, badge_code=meta[0], title=meta[1], description=meta[2])
    db.add(badge)
    db.flush()
    return badge


def _evaluate_badges(db: Session, child_id: int) -> list[BadgeOut]:
    logs = db.scalars(select(ActivityLog).where(ActivityLog.child_id == child_id)).all()
    words = db.scalars(select(WordProgress).where(WordProgress.child_id == child_id)).all()

    unlocked_now: list[BadgeOut] = []

    def try_unlock(code: str):
        b = _unlock_badge_if_needed(db, child_id, code)
        if b:
            unlocked_now.append(BadgeOut.model_validate(b))

    if len(logs) >= 1:
        try_unlock("primer-paso")
    if len(words) >= 5:
        try_unlock("explorador-palabras")
    if len(words) >= 20:
        try_unlock("coleccionista-20")
    if sum(1 for l in logs if l.module == "language") >= 3:
        try_unlock("hablante-curioso")
    if sum(1 for l in logs if l.module == "logic") >= 3:
        try_unlock("mente-despierta")
    if sum(1 for l in logs if l.module == "emotions") >= 2:
        try_unlock("corazon-amable")

    return unlocked_now


@router.post("/activity")
def log_activity_completion(
    payload: ActivityCompletionRequest,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    child = _verify_child(payload.child_id, current_parent.id, db)

    log = ActivityLog(
        child_id=child.id,
        module=payload.module,
        activity_id=payload.activity_id,
        activity_title=payload.activity_title,
        category=payload.category,
        level=payload.level,
        stars_earned=payload.stars_earned,
        duration_seconds=payload.duration_seconds,
    )
    db.add(log)
    child.stars_count += payload.stars_earned
    db.flush()

    new_badges = _evaluate_badges(db, child.id)
    db.commit()
    db.refresh(child)

    return {
        "stars_count": child.stars_count,
        "stars_earned": payload.stars_earned,
        "new_badges": new_badges,
        "tito_message": "¡Fantástico trabajo! Cada momento jugando nos ayuda a descubrir algo nuevo.",
    }


@router.post("/word")
def log_word_practice(
    payload: WordPracticeRequest,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    child = _verify_child(payload.child_id, current_parent.id, db)

    wp = db.scalar(
        select(WordProgress).where(WordProgress.child_id == child.id, WordProgress.word_id == payload.word_id)
    )
    if wp:
        wp.times_practiced += 1
        wp.last_practiced_at = datetime.now(timezone.utc)
    else:
        wp = WordProgress(
            child_id=child.id,
            word_id=payload.word_id,
            word_text=payload.word_text,
            category=payload.category,
            times_practiced=1,
        )
        db.add(wp)
        child.stars_count += 1

    db.flush()
    new_badges = _evaluate_badges(db, child.id)
    db.commit()
    db.refresh(child)

    return {
        "stars_count": child.stars_count,
        "times_practiced": wp.times_practiced,
        "new_badges": new_badges,
    }


@router.get("/{child_id}/rewards")
def get_child_rewards(
    child_id: int,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    child = _verify_child(child_id, current_parent.id, db)
    unlocked = db.scalars(
        select(BadgeUnlock).where(BadgeUnlock.child_id == child.id).order_by(BadgeUnlock.unlocked_at.desc())
    ).all()
    unlocked_codes = {b.badge_code for b in unlocked}

    all_badges = [
        {
            "badge_code": code,
            "title": title,
            "description": desc,
            "unlocked": code in unlocked_codes,
            "unlocked_at": next((b.unlocked_at for b in unlocked if b.badge_code == code), None),
        }
        for code, title, desc in BADGE_CATALOG
    ]

    return {
        "child_id": child.id,
        "nickname": child.nickname,
        "stars_count": child.stars_count,
        "unlocked_count": len(unlocked),
        "total_badges": len(BADGE_CATALOG),
        "badges": all_badges,
        "message": "Las estrellas celebran la curiosidad y el esfuerzo de explorar, sin prisas ni comparaciones.",
    }


def _build_offline_recommendations(module_counts: Counter, age_years: int) -> list[dict]:
    recs = [
        {
            "title": "Búsqueda de colores en casa",
            "area": "Vocabulario y atención",
            "duration": "10 min",
            "description": f"Pide a tu peque de {age_years} años encontrar 3 objetos de su color favorito en la sala y contarlos juntos en voz alta.",
        },
        {
            "title": "Cuento compartido antes de dormir",
            "area": "Lenguaje y vínculo familiar",
            "duration": "15 min",
            "description": "Lean un cuento con imágenes y pregúntale qué cree que siente el personaje principal.",
        },
        {
            "title": "Semáforo de respiración en familia",
            "area": "Regulación emocional",
            "duration": "5 min",
            "description": "Practiquen inhalar suave como oliendo una flor y exhalar largo como soplando una vela antes de jugar.",
        },
    ]
    if module_counts.get("logic", 0) < 2:
        recs.append(
            {
                "title": "Clasificar frutas o medias por tamaño",
                "area": "Pensamiento lógico",
                "duration": "10 min",
                "description": "Agrupen objetos cotidianos seguros por color o tamaño sobre la mesa mientras conversan.",
            }
        )
    return recs


@router.get("/{child_id}/dashboard")
def get_parent_dashboard(
    child_id: int,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    child = _verify_child(child_id, current_parent.id, db)
    logs = db.scalars(
        select(ActivityLog).where(ActivityLog.child_id == child.id).order_by(ActivityLog.completed_at.desc())
    ).all()
    words = db.scalars(
        select(WordProgress).where(WordProgress.child_id == child.id).order_by(WordProgress.last_practiced_at.desc())
    ).all()
    badges = db.scalars(select(BadgeUnlock).where(BadgeUnlock.child_id == child.id)).all()

    module_counts = Counter(log.module for log in logs)
    category_counts = Counter(log.category for log in logs)
    for w in words:
        category_counts[w.category] += 1

    total_seconds = sum(log.duration_seconds for log in logs)
    total_activities = len(logs)

    # Weekly frequency (last 7 days)
    today = datetime.now(timezone.utc).date()
    day_names = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
    weekly_frequency = []
    for offset in range(6, -1, -1):
        d = today - timedelta(days=offset)
        count = sum(
            1
            for log in logs
            if (log.completed_at.date() if log.completed_at.tzinfo else log.completed_at.date()) == d
        )
        weekly_frequency.append({"day": day_names[d.weekday()], "date": d.isoformat(), "activities": count})

    modules_breakdown = [
        {
            "module": key,
            "label": label,
            "count": module_counts.get(key, 0),
        }
        for key, label in MODULE_LABELS.items()
    ]

    skills_stimulated = [
        {
            "skill": "Vocabulario y reconocimiento visual",
            "level_note": "En exploración activa" if len(words) >= 3 else "Listo para iniciar",
            "sessions": len(words),
        },
        {
            "skill": "Expresión y comprensión oral",
            "level_note": "Participación constante" if module_counts.get("language", 0) >= 2 else "Primeros ejercicios",
            "sessions": module_counts.get("language", 0),
        },
        {
            "skill": "Memoria, atención y lógica",
            "level_note": "Buen ritmo de juego" if module_counts.get("logic", 0) >= 2 else "Por descubrir",
            "sessions": module_counts.get("logic", 0),
        },
        {
            "skill": "Identificación emocional y empatía",
            "level_note": "Explorando sentimientos" if module_counts.get("emotions", 0) >= 1 else "Disponible hoy",
            "sessions": module_counts.get("emotions", 0),
        },
    ]

    return {
        "child": {
            "id": child.id,
            "nickname": child.nickname,
            "age_years": child.age_years,
            "level": child.level,
            "stars_count": child.stars_count,
        },
        "summary": {
            "total_activities": total_activities,
            "total_minutes": max(1, round(total_seconds / 60)) if total_seconds > 0 else 0,
            "words_practiced_count": len(words),
            "badges_unlocked_count": len(badges),
            "active_days_last_7": sum(1 for d in weekly_frequency if d["activities"] > 0),
        },
        "modules_breakdown": modules_breakdown,
        "categories_worked": [{"category": k, "interactions": v} for k, v in category_counts.most_common(8)],
        "weekly_frequency": weekly_frequency,
        "skills_stimulated": skills_stimulated,
        "offline_recommendations": _build_offline_recommendations(module_counts, child.age_years),
        "recent_activities": [ActivityLogOut.model_validate(log) for log in logs[:15]],
        "words_practiced": [WordProgressOut.model_validate(w) for w in words[:30]],
        "ethical_notice": (
            "Aviso importante: Trin∆lize Pequeños es una herramienta educativa de estimulación lúdica. "
            "Los indicadores muestran únicamente actividad dentro de la app y no constituyen diagnóstico, "
            "evaluación clínica ni reemplazan la orientación de especialistas infantiles."
        ),
    }
