from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field, field_validator


PlanCode = Literal["free", "plus", "family"]


class ParentRegisterRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=5, max_length=160)
    password: str = Field(min_length=8, max_length=128)
    parental_pin: str = Field(default="1234", min_length=4, max_length=6, pattern=r"^\d+$")

    @field_validator("password")
    @classmethod
    def password_must_include_letter_and_digit(cls, value: str) -> str:
        if not any(char.isalpha() for char in value) or not any(char.isdigit() for char in value):
            raise ValueError("La contraseña debe incluir al menos una letra y un número.")
        return value


class ParentLoginRequest(BaseModel):
    email: str
    password: str


class ParentalPinVerifyRequest(BaseModel):
    pin: str = Field(min_length=4, max_length=6, pattern=r"^\d+$")


class ParentalPinUpdateRequest(BaseModel):
    current_pin: str = Field(min_length=4, max_length=6, pattern=r"^\d+$")
    new_pin: str = Field(min_length=4, max_length=6, pattern=r"^\d+$")


class ParentOut(BaseModel):
    id: int
    full_name: str
    email: str
    plan_code: str
    is_demo: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    parent: ParentOut


class ChildCreateRequest(BaseModel):
    nickname: str = Field(min_length=1, max_length=60)
    age_years: int = Field(ge=1, le=5)
    avatar_id: str = Field(default="trina-explorer", max_length=40)
    favorite_color: str = Field(default="#FF8A3D", max_length=24)


class ChildUpdateRequest(BaseModel):
    nickname: str | None = Field(default=None, min_length=1, max_length=60)
    age_years: int | None = Field(default=None, ge=1, le=5)
    avatar_id: str | None = Field(default=None, max_length=40)
    favorite_color: str | None = Field(default=None, max_length=24)
    audio_enabled: bool | None = None
    narration_speed: Literal["slow", "normal"] | None = None


class ChildOut(BaseModel):
    id: int
    parent_id: int
    nickname: str
    age_years: int
    level: int
    avatar_id: str
    favorite_color: str
    stars_count: int
    audio_enabled: bool
    narration_speed: str
    created_at: datetime

    model_config = {"from_attributes": True}


class ActivityCompletionRequest(BaseModel):
    child_id: int
    module: Literal["vocabulary", "language", "logic", "emotions"]
    activity_id: str
    activity_title: str
    category: str
    level: int = Field(ge=1, le=3)
    stars_earned: int = Field(default=2, ge=1, le=5)
    duration_seconds: int = Field(default=45, ge=5, le=3600)


class WordPracticeRequest(BaseModel):
    child_id: int
    word_id: str
    word_text: str
    category: str


class BadgeOut(BaseModel):
    badge_code: str
    title: str
    description: str
    unlocked_at: datetime

    model_config = {"from_attributes": True}


class ActivityLogOut(BaseModel):
    id: int
    module: str
    activity_id: str
    activity_title: str
    category: str
    level: int
    stars_earned: int
    duration_seconds: int
    completed_at: datetime

    model_config = {"from_attributes": True}


class WordProgressOut(BaseModel):
    word_id: str
    word_text: str
    category: str
    times_practiced: int
    last_practiced_at: datetime

    model_config = {"from_attributes": True}


class SubscriptionSwitchRequest(BaseModel):
    plan_code: PlanCode
    pin: str = Field(min_length=4, max_length=6, pattern=r"^\d+$")
