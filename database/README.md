# Base de données NexoStudio

Le site fonctionne actuellement avec une couche serveur locale en fichiers JSON dans `data/` pour rester simple sur VPS Debian 12.

Pour une vraie production durable, utiliser le schéma `database/schema.sql` avec PostgreSQL.

## Tables prévues

- `users`: comptes client, staff, admin
- `plugins`: ressources du shop
- `projects`: projets privés publiés
- `quotes`: demandes de devis
- `purchases`: achats/free claims liés au compte
- `download_events`: logs de téléchargement

## Migration recommandée

1. Installer PostgreSQL sur Debian 12.
2. Créer une DB `nexostudio`.
3. Exécuter `database/schema.sql`.
4. Remplacer les stores JSON dans `src/lib/*-store.ts` par des requêtes SQL ou Prisma.
5. Déplacer les fichiers uploadés vers un stockage privé hors `public/` pour les `.jar`.

Les logos peuvent rester publics. Les fichiers `.jar` premium doivent être servis uniquement par une route protégée.
