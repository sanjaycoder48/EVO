# EVO backend

Render: root backend; build pip install -r requirements.txt; start uvicorn app.main:app --host 0.0.0.0 --port $PORT.
Set DATABASE_URL, SUPABASE_URL and SUPABASE_ANON_KEY in Render privately. Use the Supabase session pooler. Apply migrations/001_workspace.sql using the Supabase SQL editor before using workspace endpoints. The API verifies access tokens with Supabase Auth and scopes every query to the verified user ID. The initial database connection uses the project database owner; replace with a dedicated least-privilege role before production. No AI integration or frontend auth integration yet.
Run tests from backend: pip install -r requirements-dev.txt; python -m pytest.
