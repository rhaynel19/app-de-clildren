import os
import tempfile

import pytest
from fastapi.testclient import TestClient

# Use an isolated temp SQLite database for tests
_tmp_db = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
_tmp_db.close()
os.environ["DATABASE_URL"] = f"sqlite:///{_tmp_db.name}"

from app.main import app  # noqa: E402
from app.database import _normalize_database_url  # noqa: E402


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c
    try:
        os.unlink(_tmp_db.name)
    except OSError:
        pass


@pytest.mark.parametrize(
    ("url", "expected"),
    [
        ("postgres://user:pass@host/db", "postgresql+psycopg://user:pass@host/db"),
        ("postgresql://user:pass@host/db", "postgresql+psycopg://user:pass@host/db"),
        ("sqlite:///./app.db", "sqlite:///./app.db"),
    ],
)
def test_normalize_database_url(url: str, expected: str):
    assert _normalize_database_url(url) == expected


def test_health_and_content_counts(client: TestClient):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["product"] == "Trin∆lize Pequeños"

    summary = client.get("/api/content/summary")
    assert summary.status_code == 200
    counts = summary.json()["counts"]
    assert counts["vocabulary_words"] == 100
    assert counts["vocabulary_categories"] == 9
    assert counts["language_activities"] == 30
    assert counts["memory_and_association_games"] >= 10
    assert counts["emotion_cards"] == 5


def test_register_profile_progress_and_parental_gate_deletion(client: TestClient):
    reg = client.post(
        "/api/auth/register",
        json={
            "full_name": "Carlos Méndez",
            "email": "carlos@familia.do",
            "password": "Password123",
            "parental_pin": "4321",
        },
    )
    assert reg.status_code == 201
    token = reg.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Free plan allows 1 child profile
    child_res = client.post(
        "/api/profiles",
        headers=headers,
        json={"nickname": "Lucía", "age_years": 4, "avatar_id": "trina-explorer"},
    )
    assert child_res.status_code == 201
    child = child_res.json()
    assert child["level"] == 2

    # Second profile blocked on free plan
    second_res = client.post(
        "/api/profiles",
        headers=headers,
        json={"nickname": "Diego", "age_years": 3},
    )
    assert second_res.status_code == 403

    # Log word + activity completion
    word_res = client.post(
        "/api/progress/word",
        headers=headers,
        json={"child_id": child["id"], "word_id": "ani-perro", "word_text": "Perro", "category": "animales"},
    )
    assert word_res.status_code == 200
    assert word_res.json()["stars_count"] == 1

    act_res = client.post(
        "/api/progress/activity",
        headers=headers,
        json={
            "child_id": child["id"],
            "module": "language",
            "activity_id": "lang-01",
            "activity_title": "¿Quién hace miau?",
            "category": "identificar_imagen",
            "level": 1,
            "stars_earned": 2,
            "duration_seconds": 40,
        },
    )
    assert act_res.status_code == 200
    assert act_res.json()["stars_count"] == 3
    assert any(b["badge_code"] == "primer-paso" for b in act_res.json()["new_badges"])

    # Parent dashboard includes ethical non-diagnostic notice
    dash = client.get(f"/api/progress/{child['id']}/dashboard", headers=headers)
    assert dash.status_code == 200
    assert "no constituyen diagnóstico" in dash.json()["ethical_notice"]
    assert dash.json()["summary"]["total_activities"] == 1

    # Switch plan requires PIN
    bad_switch = client.post(
        "/api/subscriptions/switch-demo",
        headers=headers,
        json={"plan_code": "family", "pin": "0000"},
    )
    assert bad_switch.status_code == 403

    good_switch = client.post(
        "/api/subscriptions/switch-demo",
        headers=headers,
        json={"plan_code": "family", "pin": "4321"},
    )
    assert good_switch.status_code == 200
    assert good_switch.json()["current_plan"] == "family"

    # Deletion requires valid parental PIN
    bad_del = client.delete(
        f"/api/profiles/{child['id']}",
        headers={**headers, "X-Parental-Pin": "9999"},
    )
    assert bad_del.status_code == 403

    good_del = client.delete(
        f"/api/profiles/{child['id']}",
        headers={**headers, "X-Parental-Pin": "4321"},
    )
    assert good_del.status_code == 200
    assert good_del.json()["deleted"] is True


def test_demo_login(client: TestClient):
    res = client.post("/api/auth/demo")
    assert res.status_code == 200
    data = res.json()
    assert data["parent"]["is_demo"] is True
    headers = {"Authorization": f"Bearer {data['access_token']}"}
    profiles = client.get("/api/profiles", headers=headers)
    assert profiles.status_code == 200
    assert len(profiles.json()) >= 2


def test_registration_and_parental_pin_validation(client: TestClient):
    weak_password = client.post(
        "/api/auth/register",
        json={
            "full_name": "Ana Pérez",
            "email": "ana@familia.do",
            "password": "solamente",
            "parental_pin": "4321",
        },
    )
    assert weak_password.status_code == 422

    bad_pin = client.post(
        "/api/auth/register",
        json={
            "full_name": "Ana Pérez",
            "email": "ana@familia.do",
            "password": "MiPassword2026",
            "parental_pin": "12ab",
        },
    )
    assert bad_pin.status_code == 422

    valid_registration = client.post(
        "/api/auth/register",
        json={
            "full_name": "Daniela Pérez",
            "email": "daniela@familia.do",
            "password": "MiPassword2026",
            "parental_pin": "4321",
        },
    )
    assert valid_registration.status_code == 201
    headers = {"Authorization": f"Bearer {valid_registration.json()['access_token']}"}

    child_at_one = client.post(
        "/api/profiles",
        headers=headers,
        json={"nickname": "Leo", "age_years": 1, "avatar_id": "trina-explorer"},
    )
    assert child_at_one.status_code == 201
    assert child_at_one.json()["age_years"] == 1
    assert child_at_one.json()["level"] == 1

    rejected_age = client.post(
        "/api/profiles",
        headers=headers,
        json={"nickname": "Adrián", "age_years": 6, "avatar_id": "trina-explorer"},
    )
    assert rejected_age.status_code == 422

    deleted_account = client.request(
        "DELETE",
        "/api/auth/account",
        headers=headers,
        json={"pin": "4321"},
    )
    assert deleted_account.status_code == 200
    assert deleted_account.json()["deleted"] is True
