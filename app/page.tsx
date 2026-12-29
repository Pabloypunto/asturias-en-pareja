import Link from "next/link";

const pillars = [
  { number: "01", title: "Rutas con sentido", text: "Itinerarios realistas, con distancias razonables y tiempo para disfrutar de cada lugar.", href: "/4-dias-en-asturias-en-pareja/", label: "Ver la ruta de 4 días" },
  { number: "02", title: "Escapadas que encajan", text: "Ideas para una pausa de fin de semana, una ocasión especial o unos días lejos de la rutina.", href: "/4-dias-en-asturias-en-pareja/", label: "Inspiraros para viajar" },
  { number: "03", title: "Asturias a vuestro ritmo", text: "Costa, pueblos, naturaleza y ciudades: elegid el tipo de viaje que os apetece compartir.", href: "/4-dias-en-asturias-en-pareja/", label: "Empezar a planificar" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Asturias en pareja, inicio">
          <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#viajar">Cómo viajar</a>
          <a href="#rutas">Rutas</a>
          <a href="#filosofia">La guía</a>
        </nav>
        <span className="header-note">NORTE · ESPAÑA</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> Una guía para viajar de dos</p>
          <h1>Asturias en pareja: <em>el viaje</em> también es parte del destino.</h1>
          <p className="hero-intro">
            Rutas, escapadas e ideas para descubrir Asturias juntos. Sin intentar verlo todo.
            Con buenos planes, decisiones prácticas y tiempo para disfrutar.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="/4-dias-en-asturias-en-pareja/">Preparad vuestro viaje <span>↗</span></Link>
            <a className="quiet-link" href="#viajar">Descubrid la guía <span>↓</span></a>
          </div>
          <div className="hero-footnote"><span>01 / 04</span><span>Una manera distinta de recorrer Asturias</span></div>
        </div>
        <div className="hero-composition" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="sun-disc" />
          <div className="landform landform-back" />
          <div className="landform landform-mid" />
          <div className="landform landform-front" />
          <div className="waterline waterline-one" />
          <div className="waterline waterline-two" />
          <span className="composition-word composition-top">mar</span>
          <span className="composition-word composition-bottom">montaña</span>
          <span className="composition-index">43° 21' N · 5° 51' O</span>
          <span className="composition-stamp">ASTURIAS<br />PARA DOS</span>
        </div>
        <div className="hero-side-label">VIAJAR · COMPARTIR · DESCUBRIR</div>
      </section>

      <section className="intro-ribbon" id="viajar">
        <span className="ribbon-kicker">NO ES SOLO UNA ESCAPADA ROMÁNTICA</span>
        <p>Es tener ganas de conocer un lugar juntos. De perderse un poco, elegir bien la próxima parada y volver con historias que son de los dos.</p>
        <span className="ribbon-flower" aria-hidden="true">✳</span>
      </section>

      <section className="section routes-section" id="rutas">
        <div className="section-topline"><span>01 — EMPEZAD POR AQUÍ</span><span>IDEAS PARA ORGANIZAR EL VIAJE</span></div>
        <div className="section-heading">
          <h2>Un lugar para cada plan.<br /><em>Una ruta para cada tiempo.</em></h2>
          <p>No hay una única forma de conocer Asturias. Lo importante es elegir un recorrido que encaje con los días que tenéis y con la manera en que os gusta viajar.</p>
        </div>
        <Link href="/4-dias-en-asturias-en-pareja/" className="route-feature">
          <div className="route-feature-number">GUÍA 01 <span>·</span> 4 DÍAS</div>
          <div className="route-feature-body">
            <span className="mini-kicker">LA PRIMERA RUTA</span>
            <h3>Qué ver en Asturias en 4 días: una ruta para disfrutar en pareja</h3>
            <p>Una primera aproximación a la región, combinando ciudades, costa y paisaje interior. Con una propuesta de recorrido y consejos para decidir dónde dormir.</p>
            <span className="feature-cta">Descubrir el itinerario <b>↗</b></span>
          </div>
          <div className="route-feature-art" aria-hidden="true">
            <div className="route-art-circle" />
            <div className="route-art-line" />
            <span className="route-art-label">CUATRO DÍAS<br />MUCHOS RECUERDOS</span>
            <span className="route-art-number">04</span>
          </div>
        </Link>
      </section>

      <section className="section pillars-section" id="filosofia">
        <div className="section-topline"><span>02 — NUESTRA FORMA DE ENTENDER EL VIAJE</span><span>MENOS PRISA, MEJORES DECISIONES</span></div>
        <div className="pillars-grid">
          {pillars.map((item) => (
            <article className="pillar-card" key={item.number}>
              <span className="pillar-number">{item.number}</span>
              <span className="pillar-symbol" aria-hidden="true">{item.number === "01" ? "↗" : item.number === "02" ? "♡" : "⌁"}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link href={item.href}>{item.label} <span>↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-note">
        <span className="closing-asterisk" aria-hidden="true">✳</span>
        <p className="mini-kicker">ASTURIAS SE DESCUBRE MEJOR SIN PRISAS</p>
        <h2>El mejor plan es el que os deja espacio para <em>disfrutarlo.</em></h2>
        <Link className="button-light" href="/4-dias-en-asturias-en-pareja/">Empezar por la ruta de 4 días <span>↗</span></Link>
      </section>

      <footer className="site-footer">
        <Link className="wordmark footer-wordmark" href="/">
          <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <p>Una guía para descubrir Asturias juntos.</p>
        <div className="footer-links"><Link href="/4-dias-en-asturias-en-pareja/">Itinerario de 4 días</Link><a href="#viajar">La guía</a></div>
        <span className="footer-small">© {new Date().getFullYear()} Asturias en pareja</span>
      </footer>
    </main>
  );
}
