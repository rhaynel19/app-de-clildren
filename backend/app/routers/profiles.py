from fastapi import APIRouter, Depends, Header, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import ChildProfile, ParentUser
from app.schemas import ChildCreateRequest, ChildOut, ChildUpdateRequest
from app.security import get_current_parent, verify_secret

router = APIRouter(prefix="/api/profiles", tags=["profiles"])

PLAN_MAX_PROFILES = {
    "free": 1,
    "plus": 1,
    "family": 3,
}


def _age_to_level(age_years: int) -> int:
    if age_years <= 3:
        return 1
    if age_years == 4:
        return 2
    return 3


def _get_owned_child(child_id: int, parent_id: int, db: Session) -> ChildProfile:
    child = db.get(ChildProfile, child_id)
    if not child or child.parent_id != parent_id:
        raise HTTPException(status_code=404, detail="Perfil infantil no encontrado.")
    return child


@router.get("", response_model=list[ChildOut])
def list_profiles(
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    rows = db.scalars(
        select(ChildProfile).where(ChildProfile.parent_id == current_parent.id).order_by(ChildProfile.id.asc())
    ).all()
    return [ChildOut.model_validate(c) for c in rows]


@router.post("", response_model=ChildOut, status_code=status.HTTP_201_CREATED)
def create_profile(
    payload: ChildCreateRequest,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    existing_count = len(
        db.scalars(select(ChildProfile).where(ChildProfile.parent_id == current_parent.id)).all()
    )
    max_allowed = PLAN_MAX_PROFILES.get(current_parent.plan_code, 1)
    if existing_count >= max_allowed:
        raise HTTPException(
            status_code=403,
            detail=f"Tu plan actual ({current_parent.plan_code}) permite hasta {max_allowed} perfil(es). Cambia al Plan Familiar para crear hasta 3 perfiles.",
        )

    child = ChildProfile(
        parent_id=current_parent.id,
        nickname=payload.nickname.strip(),
        age_years=payload.age_years,
        level=_age_to_level(payload.age_years),
        avatar_id=payload.avatar_id,
        favorite_color=payload.favorite_color,
    )
    db.add(child)
    db.commit()
    db.refresh(child)
    return ChildOut.model_validate(child)


@router.patch("/{child_id}", response_model=ChildOut)
def update_profile(
    child_id: int,
    payload: ChildUpdateRequest,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    child = _get_owned_child(child_id, current_parent.id, db)

    if payload.nickname is not None:
        child.nickname = payload.nickname.strip()
    if payload.age_years is not None:
        child.age_years = payload.age_years
        child.level = _age_to_level(payload.age_years)
    if payload.avatar_id is not None:
        child.avatar_id = payload.avatar_id
    if payload.favorite_color is not None:
        child.favorite_color = payload.favorite_color
    if payload.audio_enabled is not None:
        child.audio_enabled = payload.audio_enabled
    if payload.narration_speed is not None:
        child.narration_speed = payload.narration_speed

    db.commit()
    db.refresh(child)
    return ChildOut.model_validate(child)


@router.delete("/{child_id}")
def delete_profile_and_data(
    child_id: int,
    x_parental_pin: str = Header(..., alias="X-Parental-Pin"),
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    if not verify_secret(x_parental_pin, current_parent.parental_pin_hash):
        raise HTTPException(status_code=403, detail="PIN parental requerido o incorrecto para eliminar datos.")

    child = _get_owned_child(child_id, current_parent.id, db)
    nickname = child.nickname
    db.delete(child)
    db.commit()
    return {"deleted": True, "message": f"El perfil de {nickname} y todos sus registros fueron eliminados."}
