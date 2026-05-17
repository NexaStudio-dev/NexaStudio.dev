"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Clock3,
  FolderKanban,
  LogOut,
  MessageSquare,
  Package,
  Settings,
  ShieldCheck,
  Ticket,
  Users
} from "lucide-react";

type Role = "user" | "staff" | "admin";
type User = { name: string; email: string; role?: Role };
type Quote = {
  id: string;
  name: string;
  contact: string;
  projectType: string;
  budget: string;
  deadline: string;
  message: string;
  status: string;
  createdAt: string;
};
type Purchase = {
  slug: string;
  name: string;
  fileName: string;
  type: string;
  purchasedAt: string;
  email: string;
};
type ManagedPlugin = {
  slug: string;
  name: string;
  type: "Free" | "Premium";
  price: string;
  priceCents: number;
  stripePriceId: string | null;
  fileName: string;
  logoUrl?: string;
  version: string;
  game: string;
  downloads: string;
  updated: string;
  description: string;
  changes: string[];
};
type ManagedProject = {
  id: string;
  title: string;
  client: string;
  year: string;
  tags: string[];
  description: string;
  delivered: string[];
};

type DashboardMode = "user" | "staff" | "admin";

const seededQuotes: Quote[] = [
  {
    id: "NX-DEMO-01",
    name: "Client privé",
    contact: "client@demo.dev",
    projectType: "Plugin Minecraft",
    budget: "300 € - 800 €",
    deadline: "2 semaines",
    message: "Plugin de métiers avec menus, niveaux, permissions et récompenses configurables.",
    status: "En étude",
    createdAt: "17/05/2026 10:40"
  },
  {
    id: "NX-DEMO-02",
    name: "Serveur RP",
    contact: "rp@demo.dev",
    projectType: "Script FiveM",
    budget: "800 € et plus",
    deadline: "1 mois",
    message: "Script métier avec UI, configuration serveur et logs staff.",
    status: "Accepté",
    createdAt: "16/05/2026 18:15"
  }
];

const staffMembers = [
  { name: "Admin", email: "admin@nexastudio.dev", role: "Administrateur", status: "Actif" },
  { name: "Staff", email: "staff@nexastudio.dev", role: "Support & suivi", status: "Actif" },
  { name: "Développeur", email: "dev@nexastudio.dev", role: "Développement", status: "Disponible" }
];

const statusStyles: Record<string, string> = {
  Nouveau: "border-cyan-200/25 bg-cyan-300/10 text-cyan-50",
  "En étude": "border-blue-200/25 bg-blue-400/10 text-blue-100",
  Accepté: "border-emerald-200/25 bg-emerald-400/10 text-emerald-100",
  Refusé: "border-red-200/25 bg-red-400/10 text-red-100"
};

export function UserDashboard({ mode = "user" }: { mode?: DashboardMode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [activeView, setActiveView] = useState("overview");

  useEffect(() => {
    const load = async () => {
      const me = (await fetch("/api/auth/me").then((response) => response.json())) as { user: User | null };
      const parsedUser = me.user;
      setUser(parsedUser);

      const rawQuotes = window.localStorage.getItem("nexa-quotes");
      const storedQuotes = rawQuotes ? (JSON.parse(rawQuotes) as Quote[]) : [];
      const allQuotes = storedQuotes.length ? storedQuotes : seededQuotes;
      const canSeeAll = parsedUser?.role === "admin" || parsedUser?.role === "staff";
      setQuotes(canSeeAll ? allQuotes : allQuotes.filter((quote) => quote.contact.toLowerCase() === parsedUser?.email.toLowerCase()));

      const purchasesResponse = await fetch("/api/purchases");
      const purchasesData = purchasesResponse.ok ? ((await purchasesResponse.json()) as { purchases: Purchase[] }) : { purchases: [] };
      setPurchases(purchasesData.purchases);
    };
    void load();
  }, []);

  const role = user?.role ?? "user";
  const accessDenied = (mode === "admin" && role !== "admin") || (mode === "staff" && role !== "staff" && role !== "admin");

  const stats = useMemo(
    () => [
      { label: "Devis", value: quotes.length, icon: MessageSquare },
      { label: "En étude", value: quotes.filter((quote) => quote.status === "En étude" || quote.status === "Nouveau").length, icon: Clock3 },
      { label: "Acceptés", value: quotes.filter((quote) => quote.status === "Accepté").length, icon: CheckCircle2 },
      { label: "Downloads", value: purchases.length, icon: FolderKanban }
    ],
    [quotes, purchases.length]
  );

  const navItems = [
    { id: "overview", label: "Vue d’ensemble", icon: BarChart3, roles: ["user", "staff", "admin"] },
    { id: "quotes", label: "Devis", icon: Ticket, roles: ["user", "staff", "admin"] },
    { id: "downloads", label: "Downloads", icon: FolderKanban, roles: ["user", "staff", "admin"] },
    { id: "projects", label: "Projets", icon: FolderKanban, roles: ["user", "staff", "admin"] },
    { id: "staff", label: "Staff", icon: Users, roles: ["staff", "admin"] },
    { id: "admin-shop", label: "Gestion shop", icon: Package, roles: ["admin"] },
    { id: "admin-projects", label: "Gestion projets", icon: FolderKanban, roles: ["admin"] },
    { id: "admin-settings", label: "Paramètres", icon: Settings, roles: ["admin"] }
  ].filter((item) => item.roles.includes(role));

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/connexion");
    router.refresh();
  };
  const updateQuoteStatus = (id: string, status: string) => {
    const next = quotes.map((quote) => (quote.id === id ? { ...quote, status } : quote));
    setQuotes(next);
    const rawQuotes = window.localStorage.getItem("nexa-quotes");
    const storedQuotes = rawQuotes ? (JSON.parse(rawQuotes) as Quote[]) : seededQuotes;
    const mergedQuotes = storedQuotes.map((quote) => (quote.id === id ? { ...quote, status } : quote));
    window.localStorage.setItem("nexa-quotes", JSON.stringify(mergedQuotes));
  };

  if (!user) {
    return (
      <main className="section-shell">
        <div className="nexo-container">
          <div className="glass-panel rounded-[1.4rem] p-8">
            <h1 className="font-display text-4xl font-semibold">Connexion requise</h1>
            <p className="nexo-muted mt-4">Connecte-toi pour accéder à ton espace.</p>
            <Link href="/connexion" className="mt-6 inline-flex rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-5 py-3 text-sm text-cyan-50">
              Se connecter
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (accessDenied) {
    return (
      <main className="section-shell">
        <div className="nexo-container">
          <div className="glass-panel rounded-[1.4rem] p-8">
            <h1 className="font-display text-4xl font-semibold">Accès refusé</h1>
            <p className="nexo-muted mt-4">Ton compte n’a pas les permissions nécessaires pour cette page.</p>
            <Link href="/dashboard" className="mt-6 inline-flex rounded-xl border border-white/12 bg-white/[0.035] px-5 py-3 text-sm text-white/70">
              Retour au dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-5rem)] px-4 py-8">
      <div className="nexo-container">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="glass-panel h-fit rounded-[1.4rem] p-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-cyan-200/30 bg-cyan-300/10 font-display text-lg font-semibold text-cyan-100">
                  {user.name.slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-white/48">{user.email}</p>
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-cyan-200/20 bg-cyan-300/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-cyan-100">
                <ShieldCheck size={14} />
                {role}
              </div>
            </div>

            <nav className="mt-4 grid gap-2">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveView(id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                    activeView === id ? "border border-cyan-200/25 bg-cyan-300/10 text-cyan-50" : "border border-transparent text-white/60 hover:bg-white/[0.045] hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {label}
                </button>
              ))}
            </nav>

            <button onClick={logout} className="mt-4 flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white/62 transition hover:text-white">
              <LogOut size={17} />
              Déconnexion
            </button>
          </aside>

          <section className="grid gap-6">
            <div className="glass-panel rounded-[1.4rem] p-6">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <p className="nexo-kicker">{role === "admin" ? "Administration" : role === "staff" ? "Espace staff" : "Espace client"}</p>
                  <h1 className="mt-3 font-display text-4xl font-semibold md:text-6xl">Dashboard NexaStudio</h1>
                  <p className="nexo-muted mt-3">Suivi des devis, projets, demandes et accès liés à NEXASTUDIO.DEV.</p>
                </div>
                <Link href="/devis" className="rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-5 py-3 text-sm text-cyan-50">
                  Nouveau devis
                </Link>
              </div>
            </div>

            {activeView === "overview" ? (
              <>
                <div className="grid gap-5 md:grid-cols-4">
                  {stats.map(({ label, value, icon: Icon }) => (
                    <article key={label} className="nexo-card p-5">
                      <div className="relative z-10 flex items-center justify-between">
                        <p className="service-index">{label}</p>
                        <Icon size={18} className="text-cyan-100" />
                      </div>
                      <p className="relative z-10 mt-5 font-display text-4xl font-semibold">{value}</p>
                    </article>
                  ))}
                </div>
                <DashboardQuotes quotes={quotes.slice(0, 3)} title="Dernières demandes" canManage={role !== "user"} onStatusChange={updateQuoteStatus} />
              </>
            ) : null}

            {activeView === "quotes" ? <DashboardQuotes quotes={quotes} title={role === "user" ? "Mes devis" : "Tous les devis"} canManage={role !== "user"} onStatusChange={updateQuoteStatus} /> : null}
            {activeView === "downloads" ? <DownloadsPanel purchases={purchases} /> : null}
            {activeView === "projects" ? <ProjectsPanel role={role} /> : null}
            {activeView === "staff" ? <StaffPanel /> : null}
            {activeView === "admin-shop" ? <AdminShopPanel /> : null}
            {activeView === "admin-projects" ? <AdminProjectsPanel /> : null}
            {activeView === "admin-settings" ? <AdminSettingsPanel /> : null}
          </section>
        </div>
      </div>
    </main>
  );
}

function DownloadsPanel({ purchases }: { purchases: Purchase[] }) {
  return (
    <div className="glass-panel rounded-[1.4rem] p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <h2 className="font-display text-2xl font-semibold">Téléchargements</h2>
        <Link href="/download" className="text-sm text-cyan-100">
          Ouvrir download.nexastudio.dev
        </Link>
      </div>
      <div className="mt-4 grid gap-3">
        {purchases.length ? (
          purchases.map((purchase) => (
            <article key={`${purchase.slug}-${purchase.email}`} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <div>
                  <p className="service-index">{purchase.type} / {purchase.purchasedAt}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{purchase.name}</h3>
                  <p className="nexo-muted mt-1">{purchase.fileName}</p>
                </div>
                <a href={`/api/download/${purchase.slug}`} className="rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-4 py-3 text-sm text-cyan-50">
                  Télécharger
                </a>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-white/56">Aucun achat ou plugin gratuit lié au compte.</div>
        )}
      </div>
    </div>
  );
}

function DashboardQuotes({
  quotes,
  title,
  canManage = false,
  onStatusChange
}: {
  quotes: Quote[];
  title: string;
  canManage?: boolean;
  onStatusChange?: (id: string, status: string) => void;
}) {
  return (
    <div className="glass-panel rounded-[1.4rem] p-5">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/42">{quotes.length} entrée(s)</span>
      </div>
      <div className="mt-4 grid gap-3">
        {quotes.length ? (
          quotes.map((quote) => (
            <article key={quote.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-100/62">{quote.id} / {quote.createdAt}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{quote.projectType}</h3>
                  <p className="nexo-muted mt-2 line-clamp-2">{quote.message}</p>
                  <p className="mt-3 text-sm text-white/42">{quote.name} / {quote.contact} / {quote.budget}</p>
                </div>
                {canManage ? (
                  <select
                    value={quote.status}
                    onChange={(event) => onStatusChange?.(quote.id, event.currentTarget.value)}
                    className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-sm text-white outline-none"
                  >
                    {["Nouveau", "En étude", "Accepté", "Refusé"].map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                ) : (
                  <span className={`w-fit rounded-lg border px-3 py-2 text-sm ${statusStyles[quote.status] ?? "border-white/10 bg-white/[0.035] text-white/62"}`}>
                    {quote.status}
                  </span>
                )}
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-white/56">Aucun devis pour le moment.</div>
        )}
      </div>
    </div>
  );
}

function ProjectsPanel({ role }: { role: Role }) {
  const projects = [
    { name: "Plugin Jobs Premium", client: "Serveur privé", progress: "80%", status: "En développement" },
    { name: "Dashboard Staff", client: "Communauté gaming", progress: "55%", status: "Design validé" },
    { name: "Bot Discord Support", client: "Client particulier", progress: "100%", status: "Livré" }
  ];

  return (
    <div className="grid gap-4">
      {projects.slice(0, role === "user" ? 1 : projects.length).map((project) => (
        <article key={project.name} className="glass-panel rounded-[1.2rem] p-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="service-index">{project.client}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">{project.name}</h2>
              <p className="nexo-muted mt-2">{project.status}</p>
            </div>
            <div className="w-full md:w-64">
              <div className="flex justify-between text-xs text-white/46">
                <span>Progression</span>
                <span>{project.progress}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-cyan-300" style={{ width: project.progress }} />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function StaffPanel() {
  return (
    <div className="glass-panel rounded-[1.4rem] p-5">
      <h2 className="font-display text-2xl font-semibold">Équipe & responsabilités</h2>
      <div className="mt-4 grid gap-3">
        {staffMembers.map((member) => (
          <div key={member.email} className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 md:flex-row md:items-center">
            <div>
              <p className="font-semibold">{member.name}</p>
              <p className="text-sm text-white/48">{member.email}</p>
            </div>
            <div className="flex gap-2">
              <span className="rounded-lg border border-cyan-200/20 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">{member.role}</span>
              <span className="rounded-lg border border-emerald-200/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-100">{member.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminShopPanel() {
  const [plugins, setPlugins] = useState<ManagedPlugin[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    void refreshPlugins();
  }, []);

  const refreshPlugins = async () => {
    const pluginsResponse = await fetch("/api/admin/plugins");
    setPlugins((await pluginsResponse.json()) as ManagedPlugin[]);
  };

  const savePlugin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/plugins", {
      method: "POST",
      body: form
    });
    setPlugins((await response.json()) as ManagedPlugin[]);
    event.currentTarget.reset();
    setMessage("Ressource publiée dans le shop.");
  };

  const deletePlugin = async (slug: string) => {
    const response = await fetch("/api/admin/plugins", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug })
    });
    setPlugins((await response.json()) as ManagedPlugin[]);
  };

  return (
    <div className="admin-workspace">
      <AdminSectionHeader
        eyebrow="Shop manager"
        title="Gestion des ressources"
        description="Publie, personnalise et retire les plugins gratuits ou payants visibles sur le shop et les pages de téléchargement."
      />
      {message ? <div className="admin-alert">{message}</div> : null}

      <section className="admin-section">
        <div className="admin-section-title">
          <div>
            <p className="service-index">Nouvelle ressource</p>
            <h2>Publier dans le shop</h2>
          </div>
          <span>{plugins.length} ressource(s)</span>
        </div>
        <form onSubmit={savePlugin} className="admin-form-grid">
          <input name="name" required className="form-field" placeholder="Nom de la ressource" />
          <select name="type" className="form-field">
            <option>Premium</option>
            <option>Free</option>
          </select>
          <input name="version" className="form-field" placeholder="Version ex: 1.0.0" />
          <input name="game" className="form-field" placeholder="Versions Minecraft ex: 1.20 - 1.21.4" />
          <input name="priceCents" type="number" className="form-field" placeholder="Prix en centimes ex: 1499" />
          <input name="stripePriceId" className="form-field" placeholder="Stripe Price ID" />
          <input name="fileName" className="form-field md:col-span-2" placeholder="Fichier ex: MonPlugin-1.0.0.jar" />
          <label className="admin-upload md:col-span-2">
            <span>Logo de la ressource</span>
            <input name="logo" type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="text-sm text-white/62 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-300/12 file:px-4 file:py-2 file:text-cyan-50" />
          </label>
          <textarea name="description" required rows={4} className="form-field resize-none md:col-span-2" placeholder="Description publique" />
          <textarea name="changes" rows={4} className="form-field resize-none md:col-span-2" placeholder={"Changelog, une ligne par entrée"} />
          <button className="admin-primary-button md:w-fit">Publier la ressource</button>
        </form>
      </section>

      <section className="admin-section">
        <div className="admin-section-title">
          <div>
            <p className="service-index">Catalogue</p>
            <h2>Ressources publiées</h2>
          </div>
          <Link href="/shop" className="text-sm text-cyan-100">Voir le shop</Link>
        </div>
        <div className="admin-list">
          {plugins.map((plugin) => (
            <div key={plugin.slug} className="admin-list-item">
              <div className="flex items-center gap-3">
                <PluginLogo name={plugin.name} logoUrl={plugin.logoUrl} />
                <div>
                  <p className="font-semibold">{plugin.name}</p>
                  <p className="text-sm text-white/48">{plugin.type} / {plugin.version} / {plugin.price} / {plugin.fileName}</p>
                </div>
              </div>
              <button onClick={() => deletePlugin(plugin.slug)} className="admin-danger-button">
                Supprimer
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AdminProjectsPanel() {
  const [projects, setProjects] = useState<ManagedProject[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    void refreshProjects();
  }, []);

  const refreshProjects = async () => {
    const projectsResponse = await fetch("/api/admin/projects");
    setProjects((await projectsResponse.json()) as ManagedProject[]);
  };

  const saveProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const response = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    setProjects((await response.json()) as ManagedProject[]);
    event.currentTarget.reset();
    setMessage("Projet publié sur la page projets.");
  };

  const deleteProject = async (id: string) => {
    const response = await fetch("/api/admin/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    setProjects((await response.json()) as ManagedProject[]);
  };

  return (
    <div className="admin-workspace">
      <AdminSectionHeader
        eyebrow="Portfolio privé"
        title="Gestion des projets"
        description="Publie des réalisations anonymisées, modifie leur contenu et retire ce qui ne doit plus apparaître publiquement."
      />
      {message ? <div className="admin-alert">{message}</div> : null}

      <section className="admin-section">
        <div className="admin-section-title">
          <div>
            <p className="service-index">Nouveau projet</p>
            <h2>Publier une réalisation</h2>
          </div>
          <span>{projects.length} projet(s)</span>
        </div>
        <form onSubmit={saveProject} className="admin-form-grid">
          <input name="title" required className="form-field" placeholder="Titre du projet" />
          <input name="client" className="form-field" placeholder="Client affiché ex: Serveur privé" />
          <input name="year" className="form-field" placeholder="Année" />
          <input name="tags" className="form-field" placeholder="Tags séparés par virgule" />
          <textarea name="description" required rows={4} className="form-field resize-none md:col-span-2" placeholder="Description anonymisée" />
          <textarea name="delivered" rows={4} className="form-field resize-none md:col-span-2" placeholder={"Livrables, une ligne par entrée"} />
          <button className="admin-primary-button md:w-fit">Publier le projet</button>
        </form>
      </section>

      <section className="admin-section">
        <div className="admin-section-title">
          <div>
            <p className="service-index">Projets visibles</p>
            <h2>Réalisations publiques</h2>
          </div>
          <Link href="/projets" className="text-sm text-cyan-100">Voir la page</Link>
        </div>
        <div className="admin-list">
          {projects.map((project) => (
            <div key={project.id} className="admin-list-item">
              <div>
                <p className="font-semibold">{project.title}</p>
                <p className="text-sm text-white/48">{project.client} / {project.year}</p>
              </div>
              <button onClick={() => deleteProject(project.id)} className="admin-danger-button">
                Supprimer
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AdminSettingsPanel() {
  return (
    <div className="admin-workspace">
      <AdminSectionHeader
        eyebrow="Configuration"
        title="Paramètres du site"
        description="Contrôle les informations essentielles du site et les points à relier à Stripe, au domaine et au déploiement."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {[
          ["Domaine principal", "nexastudio.dev"],
          ["Domaine downloads", "download.nexastudio.dev"],
          ["Paiement", "Stripe Checkout"],
          ["Stockage actuel", "Fichiers JSON locaux, prêt à migrer vers SQL"]
        ].map(([label, value]) => (
          <article key={label} className="admin-section">
            <p className="service-index">{label}</p>
            <h2 className="mt-3 font-display text-2xl font-semibold">{value}</h2>
            <p className="nexo-muted mt-3 text-sm">Configurable en production via variables d’environnement et backend.</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function AdminSectionHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="admin-hero">
      <div>
        <p className="nexo-kicker">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <p>{description}</p>
    </div>
  );
}

function PluginLogo({ name, logoUrl }: { name: string; logoUrl?: string }) {
  return logoUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logoUrl} alt="" className="h-11 w-11 rounded-xl border border-white/10 object-cover" />
  ) : (
    <div className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-300/10 font-display font-semibold text-cyan-100">
      {name.slice(0, 1).toUpperCase()}
    </div>
  );
}
