import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora, Space_Grotesk } from "next/font/google";
import { SiteShell } from "@/components/layout/site-shell";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: {
    default: "NexoStudio - Plugins Minecraft, Web, API, Discord & FiveM",
    template: "%s | NexoStudio"
  },
  description:
    "NexoStudio crée des plugins Minecraft, serveurs complets, infrastructures, sites web, API, bots Discord et scripts FiveM.",
  metadataBase: new URL("https://nexastudio.dev"),
  applicationName: "NexoStudio",
  keywords: [
    "NexoStudio",
    "plugins Minecraft",
    "plugin Spigot",
    "développement Minecraft",
    "serveur Minecraft",
    "bot Discord",
    "FiveM",
    "API custom",
    "site web sur mesure"
  ],
  authors: [{ name: "NexoStudio" }],
  creator: "NexoStudio",
  publisher: "NexoStudio",
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-icon.svg"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    title: "NexoStudio",
    description: "Plugins Minecraft, serveurs complets, infrastructure, sites web, API, bots Discord et scripts FiveM.",
    url: "https://nexastudio.dev",
    siteName: "NexoStudio",
    locale: "fr_BE",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "NexoStudio",
    description: "Plugins Minecraft, web, API, Discord et FiveM sur mesure."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${space.variable} ${sora.variable} ${jetbrains.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
