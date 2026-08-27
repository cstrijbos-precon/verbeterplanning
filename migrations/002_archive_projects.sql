-- Run in Neon SQL Editor (https://console.neon.tech).
-- Archief-optie voor projecten: gearchiveerde projecten verschijnen onderin
-- de tijdlijn, los van hun resultaatgebied, en vaag (lage opacity).

ALTER TABLE verbeterplanning_projects
  ADD COLUMN IF NOT EXISTS archived BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE verbeterplanning_projects
  ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_vp_projects_archived
  ON verbeterplanning_projects (archived);
