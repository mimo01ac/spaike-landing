import type { Metadata } from "next";
import { Familjen_Grotesk, Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import Analytics from "./components/Analytics";
import "./globals.css";

// Display: Familjen Grotesk (Familjen STHLM, OFL). Brødtekst: Schibsted Grotesk
// (Bakken & Bæck, OFL). Begge er nordiske, har æ/ø/å og ægte kursiv.
const display = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.spaike.dk"),
  title: "SpAIke | Få de opgaver, der tager mest tid, til at køre af sig selv",
  description:
    "For ejerledede virksomheder med 10-250 ansatte. Jeg finder den opgave, der koster jer mest tid, og bygger en AI-løsning, der klarer den i jeres egne systemer. Fast pris, og en medarbejder godkender.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: "SpAIke | Få de opgaver, der tager mest tid, til at køre af sig selv",
    description:
      "Fra AI, man chatter med, til AI, der løser opgaverne. Find jeres trin på 2 minutter.",
    type: "website",
    locale: "da_DK",
    url: "https://www.spaike.dk",
    images: [
      {
        url: "/og/spaike-default.png",
        width: 1200,
        height: 630,
        alt: "SpAIke",
      },
    ],
  },
};

/**
 * Organization-markup for brand-entiteten (schema.org JSON-LD). Renderes på
 * alle sider via root-layoutet; fakta er offentlige firmaoplysninger (CVR).
 */
const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SpAIke",
  legalName: "mimoco ApS",
  url: "https://www.spaike.dk",
  logo: "https://www.spaike.dk/og/spaike-default.png",
  email: "michael@spaike.dk",
  vatID: "DK39127709",
  founder: { "@type": "Person", name: "Michael Mortensen" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Turistvej 177",
    postalCode: "3460",
    addressLocality: "Birkerød",
    addressCountry: "DK",
  },
  description:
    "SpAIke bygger AI-løsninger til ejerledede danske virksomheder med 10-250 ansatte: én opgave ad gangen, til fast pris, i virksomhedens egne systemer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans bg-cream text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSONLD) }}
        />
        {children}
        <Script
          src="https://analytics.spaike.dk/script.js"
          data-website-id="0b7517b0-d5a4-4785-aaff-009e05e85ba7"
          data-domains="www.spaike.dk,spaike.dk"
          strategy="afterInteractive"
          defer
        />
        <Analytics />
      </body>
    </html>
  );
}
