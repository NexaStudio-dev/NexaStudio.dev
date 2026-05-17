"use client";

import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

export function SetupGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch("/api/setup/status")
      .then((response) => response.json())
      .then((state: { installed: boolean }) => {
        if (!state.installed && !pathname.startsWith("/setup")) {
          router.replace("/setup");
          return;
        }

        if (state.installed && pathname.startsWith("/setup")) {
          router.replace("/admin");
          return;
        }

        setReady(true);
      })
      .catch(() => setReady(true));
  }, [pathname, router]);

  if (!ready && !pathname.startsWith("/setup")) return null;
  return children;
}
