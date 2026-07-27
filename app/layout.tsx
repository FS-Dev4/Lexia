import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/lib/data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = "https://www.lexiaconsultores.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lexia Consultores | Estrategia jurídica de alto nivel",
    template: "%s | Lexia Consultores",
  },
  description:
    "Lexia Consultores es una firma de abogados especializada en derecho civil, laboral, comercial y corporativo. Estrategia, precisión y confidencialidad al servicio de sus intereses. Agende su consulta hoy.",
  keywords: [
    "abogados",
    "firma de abogados",
    "asesoría legal",
    "derecho civil",
    "derecho laboral",
    "derecho comercial",
    "derecho empresarial",
    "Lexia Consultores",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteUrl,
    siteName: "Lexia Consultores",
    title: "Lexia Consultores | Estrategia jurídica de alto nivel",
    description: "Protegemos sus intereses con estrategia, experiencia y resultados.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Lexia Consultores" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lexia Consultores | Estrategia jurídica de alto nivel",
    description: "Protegemos sus intereses con estrategia, experiencia y resultados.",
  },
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: siteConfig.name,
  description:
    "Firma de abogados especializada en derecho civil, laboral, comercial, empresarial, administrativo, de familia y tributario.",
  areaServed: "CO",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cll 117 #42b-74",
    addressLocality: "Barranquilla",
    addressCountry: "CO",
  },
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  openingHours: "Mo-Fr 08:00-18:00",
  url: siteUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
