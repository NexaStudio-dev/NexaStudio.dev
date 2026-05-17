"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useInterfaceStore } from "@/store/interface-store";

const links = ["About", "Services", "Shop", "Setup", "Demo", "Contact"];

const linkTarget = (link: string) => {
  if (link === "About") return "identity";
  if (link === "Shop") return "showcase";
  if (link === "Setup") return "process";
  if (link === "Demo") return "playground";
  return link.toLowerCase();
};

export function FloatingNav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const portalOpen = useInterfaceStore((state) => state.portalOpen);
  const setPortalOpen = useInterfaceStore((state) => state.setPortalOpen);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 160);
    setCompact(latest > 70);
  });

  return (
    <>
      <motion.header
        className="fixed left-1/2 top-4 z-50 w-[min(940px,calc(100%-1.5rem))] -translate-x-1/2"
        animate={{ y: hidden ? -92 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <nav
          className={`glass-panel flex items-center justify-between rounded-2xl px-3 transition-all duration-300 ${
            compact ? "py-2" : "py-3"
          }`}
        >
          <a href="#hero" className="flex items-center gap-3 px-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-200/30 bg-cyan-300/10 font-display font-bold text-cyan-100">
              N
            </span>
            <span className="font-display text-sm font-semibold">NexoStudio</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {links.slice(0, 4).map((link) => (
              <a key={link} href={`#${linkTarget(link)}`} className="rounded-xl px-4 py-2 text-sm text-white/62 transition hover:bg-white/8 hover:text-white">
                {link}
              </a>
            ))}
          </div>
          <button
            aria-label="Open portal menu"
            onClick={() => setPortalOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <Menu size={18} />
          </button>
        </nav>
      </motion.header>
      <AnimatePresence>
        {portalOpen ? (
          <motion.div
            className="fixed inset-0 z-[90] overflow-hidden bg-absolute"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.18),transparent_33rem)] hero-panel-grid opacity-70" />
            <button
              aria-label="Close portal menu"
              onClick={() => setPortalOpen(false)}
              className="absolute right-6 top-6 z-10 grid h-12 w-12 place-items-center rounded-xl border border-white/15 bg-white/8"
            >
              <X size={20} />
            </button>
            <div className="nexo-container relative z-10 grid min-h-screen place-items-center px-6">
              <div className="grid w-full gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end">
                <div className="font-mono text-sm uppercase tracking-[0.22em] text-cyan-100/70">Menu / Services, packs, devis</div>
                <div className="grid gap-3">
                  {links.map((link, index) => (
                    <motion.a
                      href={`#${linkTarget(link)}`}
                      onClick={() => setPortalOpen(false)}
                      key={link}
                      className="group flex items-center justify-between border-b border-white/10 py-5 font-display text-4xl font-semibold text-white/82 transition hover:text-cyan-100 md:text-7xl"
                      initial={{ opacity: 0, x: 70 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.055 }}
                    >
                      {link}
                      <span className="h-3 w-24 rounded-full bg-gradient-to-r from-cyan-300/0 via-cyan-300/80 to-violet-400/0 opacity-0 transition group-hover:opacity-100" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
