import type { Metadata } from "next";
import "./globals.css";
import CookieConsent from "./components/CookieConsent";

const siteUrl = "https://asturias-en-pareja.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Asturias en pareja | Rutas, escapadas y planes para dos",
    template: "%s | Asturias en pareja",
  },
  description:
    "Descubrid Asturias en pareja con rutas, escapadas e ideas para organizar vuestro viaje a vuestro ritmo. Itinerarios útiles para disfrutar juntos.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "gtSf8MbvQNK0NBQ97ulKbRAVbwistnjhMKp-ine77q4",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Asturias en pareja",
    url: siteUrl,
    title: "Asturias en pareja | Rutas, escapadas y planes para dos",
    description:
      "Una guía para descubrir Asturias juntos: itinerarios, escapadas y planes para organizar el viaje sin prisas.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Asturias en pareja",
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Asturias en pareja",
      description:
        "Guía independiente de rutas, escapadas, alojamientos y planes para descubrir Asturias en pareja.",
      inLanguage: "es-ES",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Asturias en pareja | Rutas, escapadas y planes para dos",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      inLanguage: "es-ES",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        {children}
        <CookieConsent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
