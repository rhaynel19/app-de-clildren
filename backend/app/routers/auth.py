from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import ParentUser
from app.schemas import (
    AuthResponse,
    ParentalPinUpdateRequest,
    ParentalPinVerifyRequest,
    ParentLoginRequest,
    ParentOut,
    ParentRegisterRequest,
)
from app.security import create_access_token, get_current_parent, hash_secret, verify_secret
from app.seed import DEMO_EMAIL, ensure_demo_data

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register_parent(payload: ParentRegisterRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    if "@" not in email or "." not in email:
        raise HTTPException(status_code=422, detail="Ingresa un correo electrónico válido.")

    existing = db.scalar(select(ParentUser).where(ParentUser.email == email))
    if existing:
        raise HTTPException(status_code=409, detail="Este correo ya está registrado.")

    parent = ParentUser(
        full_name=payload.full_name.strip(),
        email=email,
        password_hash=hash_secret(payload.password),
        parental_pin_hash=hash_secret(payload.parental_pin),
        plan_code="free",
        is_demo=False,
    )
    db.add(parent)
    db.commit()
    db.refresh(parent)

    token = create_access_token(parent.id, parent.email)
    return AuthResponse(access_token=token, parent=ParentOut.model_validate(parent))


@router.post("/login", response_model=AuthResponse)
def login_parent(payload: ParentLoginRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    parent = db.scalar(select(ParentUser).where(ParentUser.email == email))
    if not parent or not verify_secret(payload.password, parent.password_hash):
        raise HTTPException(status_code=401, detail="Correo o contraseña incorrectos.")

    token = create_access_token(parent.id, parent.email)
    return AuthResponse(access_token=token, parent=ParentOut.model_validate(parent))


@router.post("/demo", response_model=AuthResponse)
def login_demo_family(db: Session = Depends(get_db)):
    ensure_demo_data(db)
    demo_parent = db.scalar(select(ParentUser).where(ParentUser.email == DEMO_EMAIL))
    if not demo_parent:
        raise HTTPException(status_code=500, detail="No se pudo inicializar la familia demo.")
    token = create_access_token(demo_parent.id, demo_parent.email)
    return AuthResponse(access_token=token, parent=ParentOut.model_validate(demo_parent))


@router.get("/me", response_model=ParentOut)
def get_me(current_parent: ParentUser = Depends(get_current_parent)):
    return ParentOut.model_validate(current_parent)


@router.post("/verify-pin")
def verify_parental_pin(
    payload: ParentalPinVerifyRequest,
    current_parent: ParentUser = Depends(get_current_parent),
):
    if not verify_secret(payload.pin, current_parent.parental_pin_hash):
        raise HTTPException(status_code=403, detail="PIN parental incorrecto.")
    return {"verified": True}


@router.put("/pin")
def update_parental_pin(
    payload: ParentalPinUpdateRequest,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    if not verify_secret(payload.current_pin, current_parent.parental_pin_hash):
        raise HTTPException(status_code=403, detail="El PIN actual no coincide.")
    current_parent.parental_pin_hash = hash_secret(payload.new_pin)
    db.commit()
    return {"updated": True, "message": "PIN parental actualizado correctamente."}


@router.delete("/account")
def delete_parent_account(
    payload: ParentalPinVerifyRequest,
    current_parent: ParentUser = Depends(get_current_parent),
    db: Session = Depends(get_db),
):
    if not verify_secret(payload.pin, current_parent.parental_pin_hash):
        raise HTTPException(status_code=403, detail="PIN parental requerido para eliminar la cuenta.")
    db.delete(current_parent)
    db.commit()
    return {"deleted": True, "message": "La cuenta familiar y todos sus perfiles fueron eliminados."}
