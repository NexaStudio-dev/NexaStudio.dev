"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/projets", label: "Projets" },
  { href: "/download", label: "Downloads" },
  { href: "/devis", label: "Devis" },
  { href: "/dashboard", label: "Dashboard" }
];

type StoredUser = {
  name: string;
  email: string;
  role?: "user" | "admin";
};

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data: { user: StoredUser | null }) => setUser(data.user))
      .catch(() => setUser(null));
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060914]/82 backdrop-blur-xl">
      <div className="nexo-container flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-300/10 font-display text-lg font-bold text-cyan-100">
            N
          </span>
          <span className="font-display text-base font-semibold">NexoStudio</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-xl px-4 py-2 text-sm text-white/64 transition hover:bg-white/7 hover:text-white",
                isActive(link.href) && "bg-white/8 text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Link href={user.role === "admin" ? "/admin" : "/dashboard"} className="rounded-xl border border-cyan-200/25 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-50">
              {user.name}
            </Link>
          ) : (
            <>
              <Link href="/connexion" className="rounded-xl px-4 py-2 text-sm text-white/68 transition hover:text-white">
                Connexion
              </Link>
              <Link href="/inscription" className="rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-4 py-2 text-sm text-cyan-50 transition hover:bg-cyan-300/18">
                Inscription
              </Link>
            </>
          )}
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Ouvrir le menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-[#060914] px-4 py-4 md:hidden">
          <div className="grid gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                {link.label}
              </Link>
            ))}
            <Link href="/connexion" onClick={() => setOpen(false)} className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
              Connexion
            </Link>
            <Link href="/inscription" onClick={() => setOpen(false)} className="rounded-xl border border-cyan-200/30 bg-cyan-300/10 px-4 py-3 text-cyan-50">
              Inscription
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
