"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useInterfaceStore } from "@/store/interface-store";

const bootLines = [
  "NexaStudio",
  "Minecraft - Web - API",
  "Project stack ready"
];

export function BootSequence() {
  const [active, setActive] = useState(true);
  const [line, setLine] = useState(0);
  const setBootComplete = useInterfaceStore((state) => state.setBootComplete);

  useEffect(() => {
    const lineTimer = window.setInterval(() => {
      setLine((current) => Math.min(current + 1, bootLines.length - 1));
    }, 520);
    const doneTimer = window.setTimeout(() => {
      setActive(false);
      setBootComplete(true);
    }, 2450);

    return () => {
      window.clearInterval(lineTimer);
      window.clearTimeout(doneTimer);
    };
  }, [setBootComplete]);

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-absolute"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015, filter: "blur(14px)" }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_28rem)]" />
          <div className="absolute inset-0 hero-panel-grid opacity-35" />
          <div className="relative z-10 flex w-[min(31rem,calc(100vw-2rem))] flex-col items-center gap-7 rounded-[1.4rem] border border-white/12 bg-white/[0.055] px-7 py-8 text-center shadow-[0_34px_110px_rgba(0,0,0,0.46)] backdrop-blur-2xl">
            <motion.div
              className="relative grid h-24 w-24 place-items-center rounded-2xl border border-cyan-200/25 bg-absolute/80 shadow-glow"
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.span
                className="absolute inset-2 rounded-xl border border-cyan-200/20"
                animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.9, 0.45] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="font-display text-5xl font-bold text-gradient">N</span>
            </motion.div>
            <div className="min-h-24 font-mono text-sm uppercase tracking-[0.18em] text-cyan-100/78">
              {bootLines.slice(0, line + 1).map((item) => (
                <motion.div key={item} className="py-1" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  {item}
                </motion.div>
              ))}
            </div>
            <div className="grid w-full gap-3">
              <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/44">
                <span>Studio status</span>
                <span className="text-cyan-100">Online</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-500 to-cyan-100"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.05, ease: "easeInOut" }}
                />
              </div>
            </div>
            <div className="flex gap-2">
              {[0, 1, 2].map((index) => (
                <motion.span
                  key={index}
                  className="h-2 w-2 rounded-full bg-cyan-300"
                  animate={{ opacity: [0.25, 1, 0.25], y: [0, -4, 0] }}
                  transition={{ duration: 1, delay: index * 0.15, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
