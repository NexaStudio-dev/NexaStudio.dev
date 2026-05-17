export const services = [
  {
    title: "Plugins Minecraft",
    tag: "Free / premium",
    description: "Plugins gratuits ou payants, releases SpigotMC, menus, économie, permissions, gameplay et outils serveur."
  },
  {
    title: "Plugin Minecraft sur mesure",
    tag: "Custom",
    description: "Développement d’un plugin personnalisable selon ton serveur, ton gameplay, ton shop ou ta communauté."
  },
  {
    title: "Serveur Minecraft complet",
    tag: "Accompagnement",
    description: "Concept, setup, proxy, lobby, modes de jeu, boutique, Discord, permissions, tests et mise en ligne."
  },
  {
    title: "Sysadmin & infrastructure",
    tag: "Gestion complète",
    description: "VPS, sécurité, sauvegardes, monitoring, panels, déploiement, optimisation et maintenance serveur."
  },
  {
    title: "Site web sur mesure",
    tag: "Vitrine / shop / entreprise",
    description: "Sites vitrines, shops, pages entreprise, panels, dashboards et interfaces propres, rapides et responsives."
  },
  {
    title: "API custom",
    tag: "Backend",
    description: "API pour connecter site, serveur Minecraft, dashboard, paiements, Discord ou services externes."
  },
  {
    title: "Bot Discord",
    tag: "Node.js / Python",
    description: "Bots de modération, tickets, commandes, statistiques, automatisations et intégrations serveur."
  },
  {
    title: "Scripts FiveM",
    tag: "Sur mesure",
    description: "Scripts RP, jobs, menus, économie, UI et outils admin adaptés à ton serveur FiveM."
  }
];

export const pluginReleases = [
  {
    slug: "nexojobs",
    name: "NexoJobs",
    type: "Premium",
    price: "14,99 €",
    priceCents: 1499,
    stripePriceId: "price_nexojobs_replace_me",
    fileName: "NexoJobs-1.4.2.jar",
    logoUrl: "",
    version: "1.4.2",
    game: "1.20 - 1.21.4",
    downloads: "1 284",
    updated: "12 mai 2026",
    description: "Système de métiers configurable avec progression, récompenses, permissions et menus propres.",
    changes: ["Nouveau menu de statistiques", "Optimisation des jobs de minage", "Corrections Paper 1.21"]
  },
  {
    slug: "nexotickets",
    name: "NexoTickets",
    type: "Free",
    price: "Gratuit",
    priceCents: 0,
    stripePriceId: null,
    fileName: "NexoTickets-2.1.0.jar",
    logoUrl: "",
    version: "2.1.0",
    game: "1.19 - 1.21.4",
    downloads: "3 842",
    updated: "6 mai 2026",
    description: "Plugin de tickets simple pour relier support en jeu, staff et Discord.",
    changes: ["Support webhook Discord", "Messages configurables", "Commande /ticket close"]
  },
  {
    slug: "nexoshopsync",
    name: "NexoShopSync",
    type: "Premium",
    price: "24,99 €",
    priceCents: 2499,
    stripePriceId: "price_nexoshopsync_replace_me",
    fileName: "NexoShopSync-1.2.8.jar",
    logoUrl: "",
    version: "1.2.8",
    game: "1.20 - 1.21.4",
    downloads: "642",
    updated: "28 avril 2026",
    description: "Synchronisation shop, rangs, coins, crates et commandes serveur avec logs propres.",
    changes: ["File d’attente des commandes", "Logs admin détaillés", "Amélioration des retries API"]
  },
  {
    slug: "nexoannounce",
    name: "NexoAnnounce",
    type: "Free",
    price: "Gratuit",
    priceCents: 0,
    stripePriceId: null,
    fileName: "NexoAnnounce-1.0.7.jar",
    logoUrl: "",
    version: "1.0.7",
    game: "1.18 - 1.21.4",
    downloads: "2 109",
    updated: "19 avril 2026",
    description: "Annonces automatiques propres avec actions, hover text et messages planifiés.",
    changes: ["MiniMessage", "Planning configurable", "Reload sans redémarrage"]
  }
];

export const privateProjects = [
  {
    title: "Serveur Survie Premium",
    client: "Serveur Minecraft privé",
    year: "2026",
    tags: ["Minecraft", "Plugins", "Shop", "Infrastructure"],
    description:
      "Création d’un setup survie complet avec économie, menus, grades, boutique, permissions, protections et optimisation serveur.",
    delivered: ["Plugin de jobs personnalisé", "Configuration permissions", "Boutique rangs et coins", "Optimisation Paper"]
  },
  {
    title: "Dashboard Staff",
    client: "Communauté gaming",
    year: "2026",
    tags: ["Web", "API", "Admin"],
    description:
      "Interface privée pour gérer les demandes, suivre les sanctions, centraliser les informations staff et connecter le site au serveur.",
    delivered: ["Dashboard responsive", "API sécurisée", "Rôles staff", "Historique des actions"]
  },
  {
    title: "Bot Discord Support",
    client: "Particulier",
    year: "2025",
    tags: ["Discord", "Node.js", "Automatisation"],
    description:
      "Bot Discord sur mesure pour tickets, commandes privées, logs staff, messages automatiques et synchronisation avec un serveur Minecraft.",
    delivered: ["Système de tickets", "Logs staff", "Commandes slash", "Webhooks configurables"]
  },
  {
    title: "Script FiveM RP",
    client: "Serveur FiveM privé",
    year: "2025",
    tags: ["FiveM", "Lua", "UI"],
    description:
      "Développement d’un script RP confidentiel avec interface propre, configuration simple et intégration au gameplay existant.",
    delivered: ["Script sur mesure", "Interface utilisateur", "Configuration serveur", "Corrections après test"]
  }
];

export const legalLinks = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/cgu", label: "CGU" },
  { href: "/cgv", label: "CGV" },
  { href: "/confidentialite", label: "Confidentialité" }
];
