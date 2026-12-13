from fastapi.testclient import TestClient
from app.main import app
from app.schemas import TaskCreate, Profile
from pydantic import ValidationError
import pytest

@pytest.mark.parametrize("path", ["/api/v1/overview", "/api/v1/tasks", "/api/v1/students/me"])
def test_protected_routes(path, monkeypatch):
    monkeypatch.delenv("DATABASE_URL", raising=False)
    with TestClient(app) as client:
        assert client.get(path).status_code == 401

@pytest.mark.parametrize("title", ["", "   ", "x" * 181])
def test_invalid_task(title):
    with pytest.raises(ValidationError):
        TaskCreate(title=title)

def test_invalid_level():
    with pytest.raises(ValidationError):
        Profile(level="invalid")
