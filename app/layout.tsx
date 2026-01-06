import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { ScrollProgressBasic3 } from "@/components/scroll-progress";
import { Toaster } from "sonner";
import Chatbot from "@/components/chatbot";

const nunito = Nunito({ subsets: ["latin"], display: "swap" });

const SITE_URL = "https://homenannyagency.ca";
const BRAND = "Home Nanny";

// ✅ Ajuste ces champs selon ta réalité
const PRIMARY_CITY = "Montréal";
const REGION = "QC";
const PHONE = "+1XXXXXXXXXX";
const EMAIL = "contact@homenannyagency.ca";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // ✅ Title optimisé intention + local
  title: {
    default: `${BRAND} | Ménage à domicile, garde d’enfants & aide aux aînés au Canada`,
    template: `%s | ${BRAND}`,
  },

  // ✅ Description orientée conversion + zones
  description:
    `Services à domicile au Canada : ménage résidentiel, garde d’enfants et accompagnement des aînés. ` +
    `Interventions à ${PRIMARY_CITY} et environs. Soumission rapide.`,

  // ✅ Keywords (pas le facteur #1, mais ok)
  keywords: [
    // Intention principale
    "services à domicile Canada",
    "ménage à domicile",
    "femme de ménage",
    "entretien ménager",
    "garde d'enfants",
    "nounou",
    "babysitting",
    "accompagnement des aînés",
    "aide à domicile seniors",
    "soins à domicile non médicaux",

    // Local Canada / Québec
    "entretien ménager Montréal",
    "ménage Montréal",
    "garde d'enfants Montréal",
    "aide aux aînés Montréal",
    "entretien ménager Laval",
    "entretien ménager Longueuil",
    "ménage Rive-Sud",
    "ménage Rive-Nord",
    "services à domicile Québec",

    // Variantes utiles
    "service de nettoyage maison",
    "nettoyage résidentiel",
    "ménage après rénovation",
    "ménage hebdomadaire",
  ],

  authors: [{ name: "Dirane Mekem", url: "https://dirane.me" }],

  // ✅ Indique les langues/régions (utile pour le Canada)
  alternates: {
    canonical: SITE_URL,
    languages: {
      "fr-CA": SITE_URL,
      "en-CA": `${SITE_URL}/en`,
    },
  },

  // ✅ Open Graph
  openGraph: {
    title: `${BRAND} | Ménage, garde d’enfants & aide aux aînés au Canada`,
    description:
      `Services à domicile au Canada : entretien ménager, garde d’enfants et accompagnement des aînés. ` +
      `Réservation/soumission rapide.`,
    url: SITE_URL,
    siteName: BRAND,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: `${BRAND} - Services à domicile au Canada`,
      },
    ],
    locale: "fr_CA",
    alternateLocale: ["en_CA"],
    type: "website",
  },

  // ✅ Twitter
  twitter: {
    card: "summary_large_image",
    title: `${BRAND} | Services à domicile au Canada`,
    description:
      "Entretien ménager, garde d’enfants et accompagnement des aînés. Soumission rapide.",
    images: ["/opengraph-image.png"],
  },

  // ✅ Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // ✅ Petite touche locale
  category: "services à domicile",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // (évite de bloquer le zoom, meilleur UX/SEO)
  themeColor: "#126B67",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // Website
      {
        "@type": "WebSite",
        name: BRAND,
        url: SITE_URL,
        inLanguage: ["fr-CA", "en-CA"],
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },

      // Local Business (✅ très important pour SEO local)
      {
        "@type": "LocalBusiness",
        name: BRAND,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image.png`,
        telephone: PHONE,
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          addressLocality: PRIMARY_CITY,
          addressRegion: REGION,
          addressCountry: "CA",
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Québec" },
          { "@type": "City", name: "Montréal" },
          { "@type": "City", name: "Laval" },
          { "@type": "City", name: "Longueuil" },
          { "@type": "City", name: "Québec" },
          { "@type": "City", name: "Ottawa" },
          { "@type": "City", name: "Toronto" },
        ],
        priceRange: "$$",
        // ✅ Tes services
        makesOffer: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Entretien ménager résidentiel",
              serviceType: "House Cleaning",
              areaServed: "CA",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Garde d’enfants à domicile",
              serviceType: "Child Care",
              areaServed: "CA",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Accompagnement des aînés",
              serviceType: "Senior Care (Non-medical)",
              areaServed: "CA",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="fr-CA" className={nunito.className}>
      <head>
        {/* ✅ hreflang (très utile au Canada) */}
        <link rel="alternate" hrefLang="fr-CA" href={SITE_URL} />
        <link rel="alternate" hrefLang="en-CA" href={`${SITE_URL}/en`} />
        <link rel="alternate" hrefLang="x-default" href={SITE_URL} />

        <link rel="canonical" href={SITE_URL} />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />

        {/* ✅ JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      <body className="antialiased bg-white text-gray-900 overflow-y-hidden">
        <ScrollProgressBasic3>
          <main className="max-w-[100vw] overflow-x-hidden">{children}</main>
          <Chatbot />
        </ScrollProgressBasic3>
        <Toaster richColors />
      </body>
    </html>
  );
}
