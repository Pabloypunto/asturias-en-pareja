import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://asturias-en-pareja.netlify.app";
const pageUrl = \`\${siteUrl}/nuestra-mirada/\`;

export const metadata: Metadata = {
  title: "Nuestra mirada: cómo recomendamos Asturias en pareja",
  description:
    "Conoce el criterio editorial de Asturias en pareja: cómo seleccionamos rutas, experiencias, restaurantes y alojamientos y qué información conviene comprobar antes de viajar.",
  alternates: { canonical: "/nuestra-mirada/" },
  openGraph: {
    type: "article",
    url: "/nuestra-mirada/",
    title: "Nuestra mirada | Asturias en pareja",
    description:
      "Una guía independiente con criterio editorial, información práctica y recomendaciones pensadas para viajar sin prisas.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": \`\${pageUrl}#about\`,
  url: pageUrl,
  name: "Nuestra mirada | Asturias en pareja",
  description: "Criterios editoriales y principios de selección de Asturias en pareja.",
  inLanguage: "es-ES",
  isPartOf: { "@id": \`\${siteUrl}/#website\` },
  about: { "@id": \`\${siteUrl}/#organization\` },
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, String.fromCharCode(92) + "u003c") }} />
      <header className="site-header about-header">
        <Link className="wordmark" href="/" aria-label="Asturias en pareja, inicio">
          <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/4-dias-en-asturias-en-pareja/">Rutas</Link>
          <Link href="/planes-en-pareja-en-asturias/">Planes</Link>
          <a href="#criterio">Nuestra mirada</a>
        </nav>
        <span className="header-note">CRITERIO EDITORIAL · ASTURIAS</span>
      </header>

      <section className="about-hero">
        <span className="about-kicker">UNA GUÍA, UNA FORMA DE MIRAR</span>
        <h1>No se trata de verlo todo.<br /><em>Se trata de elegir bien.</em></h1>
        <p>Asturias en pareja nace de una idea sencilla: ayudaros a organizar viajes con sentido, sin convertir cada escapada en una carrera de lugares pendientes.</p>
      </section>

      <section className="about-manifesto" id="criterio">
        <span>01 / EL PROPÓSITO</span>
        <div><h2>Menos acumulación. Más criterio.</h2><p>Una buena recomendación no es solo un nombre en un listado. Tiene que explicar por qué merece un hueco, en qué tipo de viaje encaja, cuánto tiempo puede llevar y qué conviene saber antes de salir.</p><p>Por eso preferimos proponer menos lugares y dar contexto. Una playa puede ser perfecta para una tarde tranquila y poco adecuada con temporal; una visita puede merecer la pena, pero exigir reserva; un restaurante puede encajar en una comida especial y no ser la opción más práctica para una parada rápida.</p></div>
      </section>

      <section className="about-criteria">
        <div className="about-section-heading"><span>02 / CÓMO ELEGIMOS</span><h2>Cuatro principios para construir cada guía.</h2></div>
        <div className="about-criterion"><span>01</span><div><h3>La recomendación tiene que tener un motivo.</h3><p>No incluimos un lugar solo porque sea conocido o aparezca repetido en otros listados. Buscamos que aporte algo al recorrido: paisaje, historia, gastronomía, descanso o una experiencia que ayude a entender mejor el territorio.</p></div></div>
        <div className="about-criterion"><span>02</span><div><h3>El recorrido debe ser posible.</h3><p>Ordenamos las propuestas por zonas y tiempos razonables. No damos por hecho que una carretera se recorre en el tiempo que marca un navegador ni que se pueden encadenar visitas sin contar aparcamiento, horarios, comidas y pausas.</p></div></div>
        <div className="about-criterion"><span>03</span><div><h3>La información práctica importa.</h3><p>Señalamos cuándo conviene reservar, qué condiciones pueden variar y dónde consultar horarios, accesos o disponibilidad. Cuando un dato depende de la temporada, lo tratamos como algo que hay que confirmar, no como una garantía permanente.</p></div></div>
        <div className="about-criterion"><span>04</span><div><h3>Una escapada en pareja no tiene una sola forma.</h3><p>Hay quien busca una ruta de montaña, quien prefiere una mesa especial, quien quiere una tarde de spa y quien disfruta perdiéndose por un pueblo. Intentamos mostrar opciones distintas sin imponer una única idea de viaje romántico.</p></div></div>
      </section>

      <section className="about-transparency">
        <div><span>03 / TRANSPARENCIA</span><h2>Qué podéis esperar de nuestras recomendaciones.</h2></div>
        <div className="about-transparency-copy">
          <p>Asturias en pareja es una guía editorial independiente. La presencia de un establecimiento o actividad responde a su encaje en el contenido. Si en algún momento una recomendación estuviera vinculada a una colaboración comercial, se indicaría de forma clara.</p>
          <p>No afirmamos haber probado personalmente cada restaurante, alojamiento o actividad que aparece en la web. Diferenciamos las propuestas editoriales de la información que debe confirmar el proveedor y enlazamos, siempre que es posible, a fuentes oficiales para consultar las condiciones vigentes.</p>
          <p>Los horarios, precios, servicios, accesos y disponibilidad pueden cambiar. Antes de reservar o desplazarse, comprobadlos con el establecimiento o el organismo responsable. Las recomendaciones se revisan cuando hay información suficiente para confirmar un cambio.</p>
        </div>
      </section>

      <section className="about-update">
        <span>04 / UNA GUÍA VIVA</span>
        <h2>Asturias cambia con las estaciones. La guía también debe hacerlo.</h2>
        <p>Revisamos los contenidos para mantenerlos útiles, corregir información que haya cambiado y añadir experiencias que aporten algo nuevo. No queremos publicar por publicar: preferimos que cada actualización mejore una decisión concreta del viaje.</p>
        <Link href="/planes-en-pareja-en-asturias/">Explorar planes para compartir <span>↗</span></Link>
      </section>

      <section className="about-end">
        <p>ASTURIAS EN PAREJA</p>
        <h2>Elegid el camino.<br />Dejad espacio para lo inesperado.</h2>
        <Link href="/">Volver al inicio <span>↗</span></Link>
      </section>

      <footer className="site-footer about-footer">
        <div className="footer-brand">
          <Link className="wordmark footer-wordmark" href="/" aria-label="Asturias en pareja, inicio">
            <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
            <span className="wordmark-sub">en pareja</span>
          </Link>
          <p>Una guía para descubrir Asturias juntos.</p>
        </div>
        <nav className="footer-links" aria-label="Navegación del pie de página">
          <Link href="/">Inicio</Link>
          <Link href="/4-dias-en-asturias-en-pareja/">Ruta de cuatro días</Link>
          <Link href="/fin-de-semana-en-asturias-en-pareja/">Escapada de fin de semana</Link>
          <Link href="/planes-en-pareja-en-asturias/">Planes en pareja</Link>
          <Link href="/nuestra-mirada/">Nuestra mirada</Link>
          <Link href="/politica-de-cookies/">Política de cookies</Link>
        </nav>
        <span className="footer-small">© {new Date().getFullYear()} Asturias en pareja</span>
      </footer>
    </main>
  );
}
