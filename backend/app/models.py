from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class ParentUser(Base):
    __tablename__ = "parent_users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(160), unique=True, index=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(256), nullable=False)
    parental_pin_hash: Mapped[str] = mapped_column(String(256), nullable=False)
    plan_code: Mapped[str] = mapped_column(String(32), default="free", nullable=False)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    children: Mapped[list["ChildProfile"]] = relationship(
        "ChildProfile", back_populates="parent", cascade="all, delete-orphan"
    )
    subscription_events: Mapped[list["SubscriptionEvent"]] = relationship(
        "SubscriptionEvent", back_populates="parent", cascade="all, delete-orphan"
    )


class ChildProfile(Base):
    __tablename__ = "child_profiles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    parent_id: Mapped[int] = mapped_column(ForeignKey("parent_users.id", ondelete="CASCADE"), nullable=False)
    nickname: Mapped[str] = mapped_column(String(60), nullable=False)
    age_years: Mapped[int] = mapped_column(Integer, nullable=False)  # 1, 2, 3, 4, or 5
    level: Mapped[int] = mapped_column(Integer, nullable=False)  # 1, 2, or 3
    avatar_id: Mapped[str] = mapped_column(String(40), default="trina-explorer", nullable=False)
    favorite_color: Mapped[str] = mapped_column(String(24), default="#FF8A3D", nullable=False)
    stars_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    audio_enabled: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    narration_speed: Mapped[str] = mapped_column(String(16), default="normal", nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    parent: Mapped["ParentUser"] = relationship("ParentUser", back_populates="children")
    activity_logs: Mapped[list["ActivityLog"]] = relationship(
        "ActivityLog", back_populates="child", cascade="all, delete-orphan"
    )
    word_progress: Mapped[list["WordProgress"]] = relationship(
        "WordProgress", back_populates="child", cascade="all, delete-orphan"
    )
    badges: Mapped[list["BadgeUnlock"]] = relationship(
        "BadgeUnlock", back_populates="child", cascade="all, delete-orphan"
    )


class ActivityLog(Base):
    __tablename__ = "activity_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    child_id: Mapped[int] = mapped_column(ForeignKey("child_profiles.id", ondelete="CASCADE"), index=True, nullable=False)
    module: Mapped[str] = mapped_column(String(32), index=True, nullable=False)  # vocabulary, language, logic, emotions
    activity_id: Mapped[str] = mapped_column(String(80), nullable=False)
    activity_title: Mapped[str] = mapped_column(String(140), nullable=False)
    category: Mapped[str] = mapped_column(String(64), nullable=False)
    level: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    stars_earned: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    duration_seconds: Mapped[int] = mapped_column(Integer, default=45, nullable=False)
    completed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    child: Mapped["ChildProfile"] = relationship("ChildProfile", back_populates="activity_logs")


class WordProgress(Base):
    __tablename__ = "word_progress"
    __table_args__ = (UniqueConstraint("child_id", "word_id", name="uq_child_word"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    child_id: Mapped[int] = mapped_column(ForeignKey("child_profiles.id", ondelete="CASCADE"), index=True, nullable=False)
    word_id: Mapped[str] = mapped_column(String(64), nullable=False)
    word_text: Mapped[str] = mapped_column(String(80), nullable=False)
    category: Mapped[str] = mapped_column(String(48), nullable=False)
    times_practiced: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    last_practiced_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    child: Mapped["ChildProfile"] = relationship("ChildProfile", back_populates="word_progress")


class BadgeUnlock(Base):
    __tablename__ = "badge_unlocks"
    __table_args__ = (UniqueConstraint("child_id", "badge_code", name="uq_child_badge"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    child_id: Mapped[int] = mapped_column(ForeignKey("child_profiles.id", ondelete="CASCADE"), index=True, nullable=False)
    badge_code: Mapped[str] = mapped_column(String(64), nullable=False)
    title: Mapped[str] = mapped_column(String(100), nullable=False)
    description: Mapped[str] = mapped_column(String(220), nullable=False)
    unlocked_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    child: Mapped["ChildProfile"] = relationship("ChildProfile", back_populates="badges")


class SubscriptionEvent(Base):
    __tablename__ = "subscription_events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    parent_id: Mapped[int] = mapped_column(ForeignKey("parent_users.id", ondelete="CASCADE"), index=True, nullable=False)
    plan_code: Mapped[str] = mapped_column(String(32), nullable=False)
    price_dop: Mapped[int] = mapped_column(Integer, nullable=False)
    status: Mapped[str] = mapped_column(String(32), default="demo_active", nullable=False)
    provider_reference: Mapped[str] = mapped_column(String(120), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    parent: Mapped["ParentUser"] = relationship("ParentUser", back_populates="subscription_events")
