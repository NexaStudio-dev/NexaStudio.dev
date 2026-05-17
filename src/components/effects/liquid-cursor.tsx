"use client";

import { motion, useSpring } from "framer-motion";
import { useMousePosition } from "@/hooks/use-mouse-position";

export function LiquidCursor() {
  const { x, y } = useMousePosition();
  const springX = useSpring(x, { stiffness: 130, damping: 24, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 130, damping: 24, mass: 0.3 });

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-16 w-16 rounded-full border border-cyan-300/30 bg-cyan-300/5 blur-[0.2px] mix-blend-screen md:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        boxShadow: "0 0 28px rgba(34, 211, 238, 0.25)"
      }}
    />
  );
}
