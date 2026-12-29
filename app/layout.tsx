import type { Metadata } from "next";
import "./globals.css";
import CookieConsent from "./components/CookieConsent";

export const metadata: Metadata = {
  title: {
    default: "Asturias en pareja | Rutas, escapadas y planes para dos",
    template: "%s | Asturias en pareja",
  },
  description:
    "Descubrid Asturias en pareja con rutas, escapadas e ideas para organizar vuestro viaje a vuestro ritmo. Itinerarios útiles para disfrutar juntos.",
  verification: {
    google: "gtSf8MbvQNK0NBQ97ulKbRAVbwistnjhMKp-ine77q4",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Asturias en pareja",
    title: "Asturias en pareja | Rutas, escapadas y planes para dos",
    description:
      "Una guía para descubrir Asturias juntos: itinerarios, escapadas y planes para organizar el viaje sin prisas.",
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}<CookieConsent /></body></html>;
}
