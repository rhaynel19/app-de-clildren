import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import ParentUser, SubscriptionEvent
from app.schemas import SubscriptionSwitchRequest
from app.security import get_current_parent, verify_secret

router = APIRouter(prefix="/api/subscriptions", tags=["subscriptions"])

PLANS = [
    {
        "code": "free",
        "name": "Plan Gratuito",
        "price_dop": 0,
        "billing_label": "RD$0 / mes",
        "tagline": "Ideal para conocer a Trina y comenzar a explorar en familia.",
        "max_profiles": 1,
        "features": [
            "Actividades seleccionadas en los 4 módulos",
            "Vocabulario básico ilustrado y narrado",
            "Seguimiento básico para 1 perfil infantil",
            "100% libre de publicidad",
        ],
    },
    {
        "code": "plus",
        "name": "Pequeños Plus",
        "price_dop": 249,
        "billing_label": "RD$249 / mes",
        "tagline": "Acceso completo para estimular lenguaje, lógica y emociones.",
        "max_profiles": 1,
        "popular": True,
        "features": [
            "Acceso completo a las 100 palabras ilustradas",
            "Todas las 30 actividades de Hablo y me expreso",
            "Todos los juegos de memoria, asociación y lógica",
            "Seguimiento detallado y recomendaciones familiares",
        ],
    },
    {
        "code": "family",
        "name": "Plan Familiar",
        "price_dop": 399,
        "billing_label": "RD$399 / mes",
        "tagline": "Pensado para hogares con varios pequeños o hermanitos.",
        "max_profiles": 3,
        "features": [
            "Hasta 3 perfiles infantiles independientes (1 a 5 años)",
            "Contenido completo ilimitado para cada perfil",
            "Seguimiento individual por niño en el Panel Parental",
            "Preparado para futuras licencias de colegios y centros",
        ],
    },
]


@router.get("/plans")
def get_subscription_plans(current_parent: ParentUser = Depends(get_current_parent)):
    return {
        "current_plan": current_parent.plan_code,
        "currency": "DOP",
        "plans": PLANS,
        "payment_gateway_status": {
            "mode": "mvp_simulation",
            "note": "Este prototipo no procesa cobros ni solicita tarjetas bancarias. Arquitectura lista para integrar Azul / CardNet (RD) o Stripe.",
        },
    }


@router.post("/switch-demo")
def switch_demo_plan(
    payload: SubscriptionSwitchRequest,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    if not verify_secret(payload.pin, current_parent.parental_pin_hash):
        raise HTTPException(status_code=403, detail="PIN parental incorrecto.")

    plan = next((p for p in PLANS if p["code"] == payload.plan_code), None)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan no encontrado.")

    current_parent.plan_code = plan["code"]
    event = SubscriptionEvent(
        parent_id=current_parent.id,
        plan_code=plan["code"],
        price_dop=plan["price_dop"],
        status="demo_active",
        provider_reference=f"DEMO-{uuid.uuid4().hex[:10].upper()}",
    )
    db.add(event)
    db.commit()

    return {
        "updated": True,
        "current_plan": current_parent.plan_code,
        "plan": plan,
        "message": f"Plan actualizado en modo demostración a {plan['name']} ({plan['billing_label']}).",
    }
