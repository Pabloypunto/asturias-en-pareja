import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://asturiasenpareja.es"),
  title: {
    default: "Asturias en pareja | Viajes, escapadas y experiencias",
    template: "%s | Asturias en pareja",
  },
  description:
    "Ideas para descubrir Asturias en pareja: itinerarios, pueblos, naturaleza, experiencias y alojamientos seleccionados para organizar vuestro viaje.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Asturias en pareja",
    title: "Asturias en pareja",
    description:
      "Una guía para descubrir Asturias juntos y organizar una escapada a vuestro ritmo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
