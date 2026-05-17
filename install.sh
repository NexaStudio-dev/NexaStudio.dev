#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$APP_DIR"

echo "==> NexoStudio installer"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js est requis. Installe Node.js 20 LTS puis relance ./install.sh"
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "npm est requis."
  exit 1
fi

DOMAIN="${DOMAIN:-nexastudio.dev}"
PORT="${PORT:-3000}"
DB_PROVIDER="${DB_PROVIDER:-json}"
DATA_DIR="$APP_DIR/data"
UPLOAD_DIR="$APP_DIR/public/uploads/plugins"

random_secret() {
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -base64 48 | tr -d '\n'
  else
    node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
  fi
}

AUTH_SECRET="$(random_secret)"
INSTALL_TOKEN="$(random_secret)"
STRIPE_WEBHOOK_SECRET="$(random_secret)"
ADMIN_PASSWORD="$(random_secret)"

mkdir -p "$DATA_DIR" "$UPLOAD_DIR"
chmod 700 "$DATA_DIR"

if [ ! -f ".env.production" ]; then
  cat > .env.production <<ENV
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://${DOMAIN}
AUTH_SECRET=${AUTH_SECRET}
INSTALL_TOKEN=${INSTALL_TOKEN}
STRIPE_SECRET_KEY=sk_live_replace_me
STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET}
DATABASE_PROVIDER=${DB_PROVIDER}
DATABASE_URL=file:./data/nexostudio.sqlite
PORT=${PORT}
ENV
  chmod 600 .env.production
  echo "==> .env.production généré"
else
  echo "==> .env.production existe déjà, non écrasé"
fi

if [ ! -f "$DATA_DIR/nexo-setup.json" ]; then
  cat > "$DATA_DIR/nexo-setup.json" <<JSON
{
  "installed": false,
  "generatedAdminPassword": "${ADMIN_PASSWORD}",
  "generatedAt": "$(date -Iseconds)"
}
JSON
  chmod 600 "$DATA_DIR/nexo-setup.json"
fi

echo "==> Installation npm"
npm ci

echo "==> Build production"
npm run build

cat <<EOF

Installation prête.

Lance le site:
  npm run start -- --hostname 127.0.0.1 --port ${PORT}

Puis ouvre:
  https://${DOMAIN}/setup

Mot de passe admin généré pour démarrer si besoin:
  ${ADMIN_PASSWORD}

Important:
- Remplace STRIPE_SECRET_KEY dans .env.production
- Configure Nginx + HTTPS
- Pour PostgreSQL, applique database/schema.sql et migre les stores JSON
EOF
