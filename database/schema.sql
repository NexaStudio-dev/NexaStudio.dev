-- NexoStudio production schema
-- Compatible PostgreSQL. Adaptable MySQL avec ajustements mineurs.

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('user', 'staff', 'admin')),
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE plugins (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('Free', 'Premium')),
  price TEXT NOT NULL,
  price_cents INTEGER NOT NULL DEFAULT 0,
  stripe_price_id TEXT,
  file_name TEXT NOT NULL,
  logo_url TEXT,
  version TEXT NOT NULL,
  game TEXT NOT NULL,
  downloads INTEGER NOT NULL DEFAULT 0,
  updated_label TEXT NOT NULL,
  description TEXT NOT NULL,
  changes JSONB NOT NULL DEFAULT '[]',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  year TEXT NOT NULL,
  tags JSONB NOT NULL DEFAULT '[]',
  description TEXT NOT NULL,
  delivered JSONB NOT NULL DEFAULT '[]',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE quotes (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  project_type TEXT NOT NULL,
  budget TEXT NOT NULL,
  deadline TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Nouveau', 'En étude', 'Accepté', 'Refusé')) DEFAULT 'Nouveau',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE purchases (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plugin_slug TEXT NOT NULL REFERENCES plugins(slug) ON DELETE CASCADE,
  stripe_session_id TEXT,
  amount_cents INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('free', 'paid', 'refunded')) DEFAULT 'free',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, plugin_slug)
);

CREATE TABLE download_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plugin_slug TEXT NOT NULL REFERENCES plugins(slug) ON DELETE CASCADE,
  ip_hash TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_quotes_status ON quotes(status);
CREATE INDEX idx_quotes_contact ON quotes(contact);
CREATE INDEX idx_purchases_user ON purchases(user_id);
CREATE INDEX idx_download_events_user_plugin ON download_events(user_id, plugin_slug);
