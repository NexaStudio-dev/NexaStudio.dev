import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora, Space_Grotesk } from "next/font/google";
import { SiteShell } from "@/components/layout/site-shell";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const siteUrl = "https://nexastudio.dev";

export const metadata: Metadata = {
  title: {
    default: "NexaStudio — Plugins Minecraft, Serveurs, API, Discord & FiveM sur mesure",
    template: "%s — NexaStudio"
  },
  description:
    "NexaStudio développe des plugins Minecraft premium sur mesure, serveurs complets, API custom, bots Discord et scripts FiveM. Studio technique belge. Devis gratuit, livraison rapide.",
  metadataBase: new URL(siteUrl),
  applicationName: "NexaStudio",
  keywords: [
    "plugin Minecraft sur mesure",
    "plugin Spigot premium",
    "plugin Spigot gratuit",
    "acheter plugin Minecraft",
    "plugin Paper 1.21",
    "développement Minecraft",
    "développeur plugin Minecraft",
    "serveur Minecraft complet",
    "setup serveur Minecraft",
    "bot Discord sur mesure",
    "bot Discord Node.js",
    "script FiveM sur mesure",
    "développeur FiveM",
    "API custom développement",
    "site web développeur",
    "NexaStudio",
    "nexastudio.dev",
    "studio développement Belgique",
    "développeur Minecraft Belgique"
  ],
  authors: [{ name: "NexaStudio", url: siteUrl }],
  creator: "NexaStudio",
  publisher: "NexaStudio",
  category: "technology",
  alternates: {
    canonical: siteUrl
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
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    title: "NexaStudio — Plugins Minecraft, Serveurs, API, Discord & FiveM",
    description:
      "Studio technique développant des plugins Minecraft premium, serveurs complets, API custom, bots Discord et scripts FiveM. Devis gratuit, livraison propre.",
    url: siteUrl,
    siteName: "NexaStudio",
    locale: "fr_BE",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaStudio — Plugins Minecraft & développement sur mesure",
    description:
      "Plugins Minecraft premium, serveurs complets, API custom, bots Discord et scripts FiveM. Studio technique belge, devis gratuit."
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "NexaStudio",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/favicon.svg`,
        width: 512,
        height: 512
      },
      description:
        "Studio de développement spécialisé Minecraft, web, API, Discord et FiveM, basé en Belgique.",
      areaServed: "Europe",
      knowsLanguage: "fr",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        url: `${siteUrl}/devis`,
        availableLanguage: "French"
      }
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "NexaStudio",
      description:
        "Plugins Minecraft sur mesure, serveurs complets, API, bots Discord et scripts FiveM.",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "fr-BE",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/shop?q={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "NexaStudio",
      url: siteUrl,
      description:
        "Développement de plugins Minecraft sur mesure (Spigot/Paper), serveurs complets, API custom, bots Discord Node.js et scripts FiveM.",
      priceRange: "€€",
      currenciesAccepted: "EUR",
      areaServed: "Europe",
      knowsLanguage: "fr",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services NexaStudio",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Plugin Minecraft sur mesure" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Serveur Minecraft complet" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bot Discord Node.js" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Script FiveM sur mesure" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "API custom" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Site web sur mesure" } }
        ]
      }
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${space.variable} ${sora.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
