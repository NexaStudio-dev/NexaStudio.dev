"use client";

import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

export function SetupGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch("/api/setup/status")
      .then((response) => response.json())
      .then((state: { installed: boolean }) => {
        if (!state.installed) {
          router.replace("/setup");
          return;
        }
        setReady(true);
      })
      .catch(() => setReady(true));
  }, [router]);

  if (!ready) return null;
  return children;
}
