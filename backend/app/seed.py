from datetime import datetime, timedelta, timezone
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import ActivityLog, BadgeUnlock, ChildProfile, ParentUser, SubscriptionEvent, WordProgress
from app.security import hash_secret

DEMO_EMAIL = "familia.demo@trinalize.do"
DEMO_PASSWORD = "TrinalizeDemo2026"
DEMO_PIN = "1234"


def ensure_demo_data(db: Session) -> None:
    """Create a realistic Dominican demo family if it does not exist yet."""
    existing = db.scalar(select(ParentUser).where(ParentUser.email == DEMO_EMAIL))
    if existing:
        return

    demo_parent = ParentUser(
        full_name="Laura Martínez (Demo)",
        email=DEMO_EMAIL,
        password_hash=hash_secret(DEMO_PASSWORD),
        parental_pin_hash=hash_secret(DEMO_PIN),
        plan_code="family",
        is_demo=True,
    )
    db.add(demo_parent)
    db.flush()

    now = datetime.now(timezone.utc)

    mateo = ChildProfile(
        parent_id=demo_parent.id,
        nickname="Mateo",
        age_years=4,
        level=2,
        avatar_id="trina-explorer",
        favorite_color="#FF8A3D",
        stars_count=28,
        audio_enabled=True,
        narration_speed="normal",
    )
    camila = ChildProfile(
        parent_id=demo_parent.id,
        nickname="Camila",
        age_years=3,
        level=1,
        avatar_id="star-bunny",
        favorite_color="#EC4899",
        stars_count=14,
        audio_enabled=True,
        narration_speed="slow",
    )
    db.add_all([mateo, camila])
    db.flush()

    sample_logs = [
        ActivityLog(
            child_id=mateo.id,
            module="vocabulary",
            activity_id="vocab-animales",
            activity_title="Exploración: Animales del entorno",
            category="animales",
            level=2,
            stars_earned=3,
            duration_seconds=95,
            completed_at=now - timedelta(days=4),
        ),
        ActivityLog(
            child_id=mateo.id,
            module="language",
            activity_id="lang-01",
            activity_title="¿Quién hace miau?",
            category="identificar_imagen",
            level=1,
            stars_earned=2,
            duration_seconds=55,
            completed_at=now - timedelta(days=3),
        ),
        ActivityLog(
            child_id=mateo.id,
            module="logic",
            activity_id="log-mem-1",
            activity_title="Memoria de Animales Amigos",
            category="memory",
            level=1,
            stars_earned=3,
            duration_seconds=110,
            completed_at=now - timedelta(days=2),
        ),
        ActivityLog(
            child_id=mateo.id,
            module="emotions",
            activity_id="emo-act-1",
            activity_title="¿Cómo se siente Trina hoy?",
            category="identify",
            level=1,
            stars_earned=2,
            duration_seconds=60,
            completed_at=now - timedelta(days=1),
        ),
        ActivityLog(
            child_id=mateo.id,
            module="language",
            activity_id="lang-21",
            activity_title="Arma la frase del perro",
            category="construir_frase",
            level=2,
            stars_earned=3,
            duration_seconds=80,
            completed_at=now - timedelta(hours=5),
        ),
        ActivityLog(
            child_id=camila.id,
            module="vocabulary",
            activity_id="vocab-colores",
            activity_title="Exploración: Primeros colores",
            category="colores",
            level=1,
            stars_earned=2,
            duration_seconds=70,
            completed_at=now - timedelta(days=1),
        ),
    ]
    db.add_all(sample_logs)

    sample_words = [
        WordProgress(child_id=mateo.id, word_id="ani-perro", word_text="Perro", category="animales", times_practiced=4),
        WordProgress(child_id=mateo.id, word_id="ani-gato", word_text="Gato", category="animales", times_practiced=3),
        WordProgress(child_id=mateo.id, word_id="ali-mango", word_text="Mango", category="alimentos", times_practiced=2),
        WordProgress(child_id=mateo.id, word_id="col-azul", word_text="Azul", category="colores", times_practiced=3),
        WordProgress(child_id=mateo.id, word_id="nat-sol", word_text="Sol", category="naturaleza", times_practiced=2),
        WordProgress(child_id=mateo.id, word_id="fam-mama", word_text="Mamá", category="familia", times_practiced=5),
        WordProgress(child_id=camila.id, word_id="col-rojo", word_text="Rojo", category="colores", times_practiced=3),
        WordProgress(child_id=camila.id, word_id="ani-vaca", word_text="Vaca", category="animales", times_practiced=2),
    ]
    db.add_all(sample_words)

    sample_badges = [
        BadgeUnlock(
            child_id=mateo.id,
            badge_code="primer-paso",
            title="Primer Paso con Trina",
            description="Completaste tu primera actividad educativa jugando.",
        ),
        BadgeUnlock(
            child_id=mateo.id,
            badge_code="explorador-palabras",
            title="Explorador de Palabras",
            description="Practicaste 5 o más palabras nuevas en español.",
        ),
        BadgeUnlock(
            child_id=camila.id,
            badge_code="primer-paso",
            title="Primer Paso con Trina",
            description="Completaste tu primera actividad educativa jugando.",
        ),
    ]
    db.add_all(sample_badges)

    db.add(
        SubscriptionEvent(
            parent_id=demo_parent.id,
            plan_code="family",
            price_dop=399,
            status="demo_active",
            provider_reference="DEMO-FAMILY-SEED",
        )
    )
    db.commit()
