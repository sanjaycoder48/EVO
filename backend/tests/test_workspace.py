from fastapi.testclient import TestClient
from app.main import app
from app.schemas import TaskCreate
from pydantic import ValidationError
import pytest

def test_private_routes_require_auth(monkeypatch):
    monkeypatch.delenv("DATABASE_URL", raising=False)
    with TestClient(app) as client:
        for path in ("/api/v1/students/me", "/api/v1/tasks", "/api/v1/overview"):
            assert client.get(path).status_code == 401

def test_blank_task_rejected():
    with pytest.raises(ValidationError):
        TaskCreate(title="   ")
