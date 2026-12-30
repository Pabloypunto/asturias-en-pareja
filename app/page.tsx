import Link from "next/link";

const siteUrl = "https://asturias-en-pareja.netlify.app";

const routeNotes = [
  {
    number: "01",
    title: "Cuatro días por Asturias",
    area: "CENTRO → ORIENTE",
    detail: "Oviedo, Gijón, la costa de Ribadesella y los Picos de Europa. Una primera ruta con restaurantes, alojamientos y planes seleccionados.",
    href: "/4-dias-en-asturias-en-pareja/",
    action: "Leer la ruta",
  },
  {
    number: "02",
    title: "Escapadas de fin de semana",
    area: "DOS DÍAS, BIEN APROVECHADOS",
    detail: "Dos días entre Villaviciosa, Tazones, Rodiles y Lastres: mar, gastronomía y una escapada sin grandes desplazamientos.",
    href: "/fin-de-semana-en-asturias-en-pareja/",
    action: "Leer la escapada",
  },
  {
    number: "03",
    title: "Planes para compartir",
    area: "EXPERIENCIAS Y LUGARES",
    detail: "Pequeños descubrimientos, mesas que merecen el viaje y actividades que se salen un poco de lo previsto.",
    href: "/planes-en-pareja-en-asturias/",
    action: "Explorar planes",
  },
];

const homeStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: siteUrl,
  name: "Asturias en pareja | Rutas, escapadas y planes para dos",
  description:
    "Descubrid Asturias en pareja con rutas, escapadas e ideas para organizar vuestro viaje a vuestro ritmo.",
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#organization` },
  inLanguage: "es-ES",
};

export default function Home() {
  return (
    <main className="home-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, String.fromCharCode(92) + "u003c") }} />
      <header className="site-header home-header">
        <Link className="wordmark" href="/" aria-label="Asturias en pareja, inicio">
          <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#rutas">Rutas</a>
          <Link href="/nuestra-mirada/">La mirada</Link>
          <Link href="/planes-en-pareja-en-asturias/">Planes</Link>
          <a href="#cuaderno">Cuaderno</a>
        </nav>
        <span className="header-note">GUÍA INDEPENDIENTE · ASTURIAS</span>
      </header>

      <section className="home-opening">
        <div className="home-opening-topline">
          <span>UNA GUÍA PARA DOS</span>
          <span>43° 21&apos; N — 5° 51&apos; O</span>
        </div>
        <div className="home-opening-grid">
          <div className="home-title-column">
            <p className="home-overline"><span /> VIAJAR JUNTOS, PERO A VUESTRO MODO</p>
            <h1>Asturias <span>en pareja</span></h1>
            <p className="home-lead">
              Rutas con sentido, alojamientos con personalidad y planes que merecen un hueco en el viaje.
              Una guía para descubrir Asturias juntos, sin intentar verlo todo.
            </p>
            <div className="home-primary-actions">
              <Link className="home-main-link" href="/4-dias-en-asturias-en-pareja/">
                Empezar por una ruta <span>↗</span>
              </Link>
              <a className="home-secondary-link" href="#rutas">Explorar la guía <span>↓</span></a>
            </div>
          </div>
          <aside className="home-field-index" aria-label="La guía en tres ideas">
            <div className="field-index-top"><span>NOTAS DE VIAJE</span><span>N.º 001</span></div>
            <div className="field-index-main">
              <span className="field-index-big">2</span>
              <div><strong>Personas</strong><small>Una forma compartida de descubrir.</small></div>
            </div>
            <div className="field-index-rule"><span /></div>
            <div className="field-index-bottom">
              <div><strong>Asturias</strong><small>Un territorio para recorrer sin prisa.</small></div>
              <span className="field-index-coast">COSTA<br />Y MONTAÑA</span>
            </div>
            <span className="field-index-side">CUADERNO DE CAMPO · 2026</span>
          </aside>
        </div>
        <div className="home-opening-foot">
          <span>RUTAS · ALOJAMIENTOS · GASTRONOMÍA · EXPERIENCIAS</span>
          <span>HECHO PARA VIAJAR MEJOR</span>
        </div>
      </section>

      <section className="home-manifesto" id="manera-de-viajar">
        <div className="manifesto-index">01 / LA MIRADA</div>
        <div className="manifesto-copy">
          <h2>No queremos enseñaros toda Asturias. Queremos ayudaros a elegir <span>bien qué vivir.</span></h2>
          <p>Un buen viaje no se mide por el número de lugares visitados. Se recuerda por una comida que alargasteis, una carretera que no esperabais, una playa en la que os quedasteis más de la cuenta o un alojamiento al que apetece volver.</p>
          <Link className="manifesto-more" href="/nuestra-mirada/">Conoced nuestra forma de elegir <span>↗</span></Link>
        </div>
        <div className="manifesto-signature">MENOS CHECKLIST.<br />MÁS VIAJE.</div>
      </section>

      <section className="home-routes" id="rutas">
        <div className="home-section-heading">
          <div>
            <span className="home-section-kicker">02 / EMPEZAD A PLANEAR</span>
            <h2>El viaje empieza<br />con una buena elección.</h2>
          </div>
          <p>Guías pensadas para tomar decisiones: qué merece la pena, cómo ordenar las paradas, dónde comer y qué alojamiento encaja con vuestro plan.</p>
        </div>

        <div className="home-route-ledger">
          <div className="ledger-heading"><span>CUADERNO DE RUTAS</span><span>SELECCIÓN EDITORIAL</span></div>
          {routeNotes.map((route) => (
            <article className={route.number === "01" ? "ledger-row ledger-row-featured" : "ledger-row"} key={route.number}>
              <span className="ledger-number">{route.number}</span>
              <div className="ledger-title-block">
                <span className="ledger-area">{route.area}</span>
                <h3>{route.title}</h3>
                <p>{route.detail}</p>
              </div>
              {route.href.startsWith("#") ? (
                <span className="ledger-action ledger-action-disabled">En preparación</span>
              ) : (
                <Link className="ledger-action" href={route.href}>
                  {route.action}<span>↗</span>
                </Link>
              )}
              <span className="ledger-hover-mark" aria-hidden="true">+</span>
            </article>
          ))}
        </div>
      </section>

      <section className="home-special" id="cuaderno">
        <div className="special-topline"><span>03 / UNA RUTA, DE UN VISTAZO</span><span>GUÍA 001</span></div>
        <div className="special-layout">
          <div className="special-heading">
            <span className="special-label">LA PRIMERA PROPUESTA</span>
            <h2>Cuatro días.<br /><span>Dos bases.</span><br />Mucho por descubrir.</h2>
            <p>Una ruta que avanza desde el centro hasta el oriente de Asturias. Sin cambiar de alojamiento cada noche y con tiempo para combinar imprescindibles y descubrimientos menos obvios.</p>
            <Link href="/4-dias-en-asturias-en-pareja/" className="special-link">Ver itinerario completo <span>↗</span></Link>
          </div>
          <div className="special-route" aria-label="Recorrido de la ruta de cuatro días">
            <div className="special-route-line"><span className="route-line-progress" /></div>
            <div className="special-stop"><span className="stop-dot">01</span><div><strong>Oviedo</strong><small>Casco histórico y Naranco</small></div><span className="stop-tag">DÍA 1</span></div>
            <div className="special-stop"><span className="stop-dot">02</span><div><strong>Gijón y Lavandera</strong><small>Mar y cultura sidrera</small></div><span className="stop-tag">DÍA 2</span></div>
            <div className="special-stop"><span className="stop-dot">03</span><div><strong>Ribadesella</strong><small>Cueva, costa y paisaje protegido</small></div><span className="stop-tag">DÍA 3</span></div>
            <div className="special-stop"><span className="stop-dot">04</span><div><strong>Cangas de Onís</strong><small>Covadonga y Picos de Europa</small></div><span className="stop-tag">DÍA 4</span></div>
            <div className="special-route-foot"><span>OVIEDO → ORIENTE</span><span>RUTA EN COCHE</span></div>
          </div>
        </div>
      </section>

      <section className="home-principles">
        <div className="principles-heading">
          <span className="home-section-kicker">04 / CÓMO ESTÁ HECHA ESTA GUÍA</span>
          <h2>Información para disfrutar. No para acumular pestañas.</h2>
        </div>
        <div className="principle-list">
          <article><span>01</span><div><h3>Recomendaciones concretas</h3><p>Restaurantes, alojamientos, playas, visitas y actividades con un motivo para estar en la guía.</p></div></article>
          <article><span>02</span><div><h3>Ritmos que tienen sentido</h3><p>Distancias razonables, alternativas por tiempo y propuestas que no convierten cada día en una carrera.</p></div></article>
          <article><span>03</span><div><h3>Una mirada para dos</h3><p>Ideas para compartir, desde una experiencia especial hasta un paseo sencillo que merece la pena.</p></div></article>
        </div>
      </section>

      <section className="home-closing">
        <span className="closing-coordinate">43° 21&apos; N · 5° 51&apos; O</span>
        <p>ASTURIAS EN PAREJA</p>
        <h2>Elegid el camino.<br />Lo demás, que os sorprenda.</h2>
        <Link href="/4-dias-en-asturias-en-pareja/">Descubrir la ruta de cuatro días <span>↗</span></Link>
      </section>

      <footer className="site-footer">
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
