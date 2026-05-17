import Link from "next/link";
import { legalLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-4 py-12">
      <div className="nexo-container grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="nexo-kicker">NexaStudio</p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/58">
            Plugins Minecraft, serveurs complets, infrastructure, sites web, API, bots Discord et scripts FiveM sur mesure.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-white/38">
            NEXASTUDIO.DEV / Affilié à SauroraaSNC / N° 1031.598.463
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-white/56">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
