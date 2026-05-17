# Sécurité NexoStudio

## Contrôles en place

- Sessions en cookie `httpOnly`
- Mots de passe hashés avec PBKDF2 + sel
- Rôles `user`, `staff`, `admin`
- API admin protégées par rôle admin
- Téléchargements premium protégés par session + achat
- Fichiers premium servis par route API, pas par lien public direct
- Upload logo limité à 2 Mo et types image uniquement
- Robots bloque les routes privées

## Tests locaux

Lancer le serveur, puis:

```bash
SECURITY_CHECK_URL=http://127.0.0.1:3008 npm run security:check
```

Ces checks ne remplacent pas un audit externe, mais vérifient les protections principales:

- admin sans session refusé
- download premium sans session refusé
- `/api/auth/me` ne fuite pas le hash
- robots/sitemap disponibles

## Avant production

- Passer de `data/*.json` à PostgreSQL/MySQL
- Stocker les `.jar` hors dossier public
- Activer HTTPS obligatoire via Nginx/Certbot
- Configurer Stripe en live
- Ajouter rate limiting au niveau Nginx ou reverse proxy
- Ajouter sauvegardes automatiques DB + uploads
