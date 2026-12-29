import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://asturias-en-pareja.netlify.app"),
  title: {
    default: "Asturias en pareja | Rutas, escapadas y planes para dos",
    template: "%s | Asturias en pareja",
  },
  description:
    "Descubrid Asturias en pareja con rutas, escapadas e ideas para organizar vuestro viaje a vuestro ritmo. Itinerarios útiles para disfrutar juntos.",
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
  return <html lang="es"><body>{children}</body></html>;
}
