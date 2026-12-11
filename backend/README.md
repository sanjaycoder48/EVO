# EVO API foundation

Render Web Service: root directory `backend`, runtime Python, build `pip install -r requirements.txt`, start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set DATABASE_URL privately to the Supabase session pooler URL. Health check path `/health`. Test `/ready` for database connectivity. No learner data endpoints or authentication yet. Do not store student data until access controls are implemented.
