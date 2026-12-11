BEGIN;
CREATE SCHEMA IF NOT EXISTS evo_private;
REVOKE ALL ON SCHEMA evo_private FROM PUBLIC, anon, authenticated;
CREATE TABLE IF NOT EXISTS evo_private.profiles (
 user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 name varchar(60) NOT NULL DEFAULT '',
 level varchar(40) NOT NULL DEFAULT '',
 goal varchar(240) NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS evo_private.tasks (
 id uuid PRIMARY KEY,
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 title varchar(180) NOT NULL CHECK (length(trim(title)) > 0),
 done boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS tasks_owner_idx ON evo_private.tasks(user_id,created_at);
ALTER TABLE evo_private.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE evo_private.tasks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA evo_private FROM PUBLIC, anon, authenticated;
COMMIT;
