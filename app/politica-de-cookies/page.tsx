import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Información sobre las cookies necesarias y analíticas utilizadas en Asturias en pareja.",
  alternates: { canonical: "/politica-de-cookies/" },
};

export default function PoliticaCookiesPage() {
  return (
    <main className="article-page">
      <header className="site-header">
        <Link className="wordmark" href="/">
          <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <nav className="main-nav"><Link href="/">Inicio</Link><Link href="/4-dias-en-asturias-en-pareja/">Rutas</Link></nav>
      </header>
      <section className="article-hero">
        <p className="eyebrow"><span className="eyebrow-mark" /> INFORMACIÓN LEGAL</p>
        <h1>Política de <em>cookies.</em></h1>
        <p className="article-lead">Esta página explica qué tecnologías de almacenamiento utiliza Asturias en pareja y cómo puedes decidir sobre las cookies analíticas.</p>
      </section>
      <section className="article-intro">
        <div><span className="article-section-number">01 / QUÉ UTILIZAMOS</span><h2>Solo lo necesario, salvo que nos autorices a medir.</h2></div>
        <div>
          <p>La web puede utilizar almacenamiento local del navegador para recordar la elección que hagas en el panel de cookies. Este almacenamiento es necesario para conservar tus preferencias y evitar que el aviso aparezca en cada visita.</p>
          <p>Si aceptas las cookies analíticas, se activa Google Analytics 4, un servicio de medición de Google. En esta web está configurado con el identificador de medición G-PH4N7K1G8P. Si rechazas las analíticas, la etiqueta de Google Analytics no se carga.</p>
        </div>
      </section>
      <section className="day-list">
        <article className="day-row">
          <div className="day-marker"><span>02 / CATEGORÍAS</span><b>01</b></div>
          <div className="day-copy"><h2>Cookies necesarias</h2><p>Permiten recordar tu decisión sobre las cookies. No se utilizan para elaborar perfiles publicitarios.</p><span className="day-note">ACTIVAS PARA RECORDAR TU ELECCIÓN</span></div>
        </article>
        <article className="day-row">
          <div className="day-marker"><span>03 / CATEGORÍAS</span><b>02</b></div>
          <div className="day-copy"><h2>Cookies analíticas</h2><p>Google Analytics 4 ayuda a conocer estadísticas de uso, como las páginas consultadas y la interacción con el sitio. Solo se activa después de que aceptes expresamente esta categoría. Puedes rechazarla sin que eso limite el acceso al contenido.</p><span className="day-note">SOLO CON TU CONSENTIMIENTO</span></div>
        </article>
        <article className="day-row">
          <div className="day-marker"><span>04 / CONTROL</span><b>03</b></div>
          <div className="day-copy"><h2>Cambiar o retirar tu elección</h2><p>Puedes modificar tu decisión en cualquier momento desde el botón «Cookies» situado en la parte inferior de la web. Si retiras el consentimiento, Google Analytics dejará de cargarse en las siguientes páginas que visites.</p></div>
        </article>
      </section>
      <section className="article-end">
        <p className="mini-kicker">ASTURIAS EN PAREJA</p>
        <h2>Tu elección puede cambiar cuando quieras.</h2>
        <Link className="button-light" href="/">Volver a la guía <span>↗</span></Link>
      </section>
      <footer className="site-footer">
        <Link className="wordmark footer-wordmark" href="/"><span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span><span className="wordmark-sub">en pareja</span></Link>
        <p>Una guía para descubrir Asturias juntos.</p>
        <div className="footer-links"><Link href="/">Inicio</Link><Link href="/4-dias-en-asturias-en-pareja/">Ruta de cuatro días</Link></div>
      </footer>
    </main>
  );
}
