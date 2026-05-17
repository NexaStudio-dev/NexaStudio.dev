"use client";

import { ReactNode } from "react";
import { LiquidCursor } from "@/components/effects/liquid-cursor";
import { ClientGuard } from "@/components/effects/client-guard";
import { NoiseOverlay } from "@/components/effects/noise-overlay";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SetupGate } from "@/components/setup/setup-gate";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <NoiseOverlay />
      <ClientGuard />
      <LiquidCursor />
      <SetupGate>
        <SiteHeader />
        {children}
        <SiteFooter />
      </SetupGate>
    </SmoothScrollProvider>
  );
}
