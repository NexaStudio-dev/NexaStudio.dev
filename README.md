# NexaStudio.dev

NexoStudio website and dashboard for Minecraft plugins, private projects, quotes, downloads, Stripe checkout, and admin management.

## Local install

```bash
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

First visit:

```text
http://127.0.0.1:3000/setup
```

## Debian 12 + Docker

```bash
cp .env.example .env.production
nano .env.production
docker compose up -d --build
```

Then configure Nginx to proxy:

- `nexastudio.dev`
- `www.nexastudio.dev`
- `download.nexastudio.dev`

to `http://127.0.0.1:3000`.

## Security checks

```bash
SECURITY_CHECK_URL=http://127.0.0.1:3000 npm run security:check
```

## Notes

- Runtime data is stored in `data/`.
- Uploaded plugin logos are stored in `public/uploads/`.
- For larger production use, migrate to PostgreSQL using `database/schema.sql`.
