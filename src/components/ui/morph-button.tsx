"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type MorphButtonProps = HTMLMotionProps<"button"> & {
  variant?: "primary" | "ghost";
};

export function MorphButton({ className, children, variant = "primary", ...props }: MorphButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-xl px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] transition duration-300",
        "before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-white/12 before:transition-transform before:duration-300 hover:before:translate-y-0",
        variant === "primary"
          ? "border border-cyan-200/45 bg-cyan-300/14 text-cyan-50 shadow-[0_16px_42px_rgba(34,211,238,0.14)]"
          : "border border-white/12 bg-white/[0.035] text-white/76 hover:border-white/22 hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
