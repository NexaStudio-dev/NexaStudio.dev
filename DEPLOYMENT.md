# Déploiement NexoStudio sur Debian 12

## Prérequis

- Debian 12
- Docker + Docker Compose
- Nginx
- Domaine `nexastudio.dev`
- Sous-domaine `download.nexastudio.dev`

## Variables d’environnement

Créer `.env.production`:

```env
NEXT_PUBLIC_SITE_URL=https://nexastudio.dev
STRIPE_SECRET_KEY=sk_live_xxx
```

Remplacer les `stripePriceId` dans `src/lib/site-data.ts` ou via le dashboard admin avec les vrais Price IDs Stripe.

## Build

```bash
cp .env.example .env.production
nano .env.production
docker compose up -d --build
```

Au premier accès, ouvrir `/setup` pour créer le premier compte administrateur.

## Installation Docker sur Debian 12

```bash
sudo apt update
sudo apt install -y ca-certificates curl gnupg git nginx
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/debian/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/debian bookworm stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

## Nginx

Les deux domaines peuvent pointer vers la même app Next.js:

```nginx
server {
  server_name nexastudio.dev www.nexastudio.dev download.nexastudio.dev;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

Le middleware route automatiquement `download.nexastudio.dev` vers `/download`.

Activer HTTPS:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d nexastudio.dev -d www.nexastudio.dev -d download.nexastudio.dev
```

## Notes sécurité

- Les sessions utilisent un cookie httpOnly.
- Les mots de passe sont hashés en PBKDF2 avec sel.
- Les téléchargements premium vérifient l’achat côté serveur.
- Les fichiers de données locaux sont dans `data/`; pour une vraie production scalable, remplacer par PostgreSQL/MySQL.
