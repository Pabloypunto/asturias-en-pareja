import Link from "next/link";

const itinerary = [
  {
    number: "01",
    title: "Un viaje pensado para disfrutarlo juntos",
    description:
      "Rutas con sentido, tiempos realistas y recomendaciones para conocer Asturias sin convertir cada día en una carrera.",
  },
  {
    number: "02",
    title: "Elegid bien dónde hacer base",
    description:
      "No siempre merece la pena cambiar de alojamiento cada noche. Os ayudamos a decidir dónde dormir según el recorrido.",
  },
  {
    number: "03",
    title: "Planes para cada forma de viajar",
    description:
      "Mar, montaña, pueblos, gastronomía y momentos para improvisar. Asturias también se descubre sin seguir el reloj.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Asturias en pareja, inicio">
          <span className="wordmark-main">asturias</span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#itinerarios">Itinerarios</a>
          <a href="#inspiracion">Inspiración</a>
          <a href="#sobre-la-guia">La guía</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Una guía para viajar juntos</p>
          <h1>Asturias se disfruta más cuando el viaje también forma parte del destino.</h1>
          <p className="hero-intro">
            Ideas, rutas y recomendaciones para descubrir Asturias en pareja:
            con tiempo para explorar, elegir el camino y disfrutar de cada parada.
          </p>
          <a className="text-link" href="#itinerarios">
            Empezad a preparar vuestro viaje <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-art" aria-label="Paisaje abstracto inspirado en la costa y las montañas de Asturias">
          <div className="art-sun" />
          <div className="art-mountain art-mountain-back" />
          <div className="art-mountain art-mountain-front" />
          <div className="art-sea" />
          <span className="art-caption">Entre la costa y la montaña</span>
        </div>
      </section>

      <section className="intro-band" id="sobre-la-guia">
        <p className="eyebrow">Mucho más que una escapada romántica</p>
        <p className="intro-statement">
          Una guía para quienes quieren conocer Asturias juntos, tanto si venís
          a desconectar un fin de semana como si estáis preparando vuestro primer
          gran viaje por la región.
        </p>
      </section>

      <section className="section itineraries" id="itinerarios">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Empezad por aquí</p>
            <h2>Un viaje, muchas maneras de vivirlo.</h2>
          </div>
          <p className="section-note">
            Recorridos posibles, explicados con detalle para que sepáis qué
            encaja mejor con vuestro tiempo.
          </p>
        </div>
        <article className="feature-guide">
          <div className="feature-index">GUÍA · 4 DÍAS</div>
          <div className="feature-content">
            <p className="eyebrow">La primera ruta</p>
            <h3>Cuatro días en Asturias en pareja</h3>
            <p>
              Una propuesta para conocer distintos paisajes de Asturias sin
              pasaros el viaje dentro del coche. Con una ruta coherente,
              decisiones prácticas y alternativas para adaptar el plan.
            </p>
            <span className="coming-soon">Próximamente</span>
          </div>
          <div className="feature-aside">
            <span>01</span>
            <span>Una primera forma de descubrir Asturias</span>
          </div>
        </article>
      </section>

      <section className="section principles" id="inspiracion">
        <p className="eyebrow">Cómo entendemos esta guía</p>
        <div className="principle-list">
          {itinerary.map((item) => (
            <article className="principle" key={item.number}>
              <span className="principle-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <Link className="wordmark wordmark-footer" href="/">
          <span className="wordmark-main">asturias</span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <p>Una forma de descubrir Asturias juntos.</p>
        <span className="footer-small">© {new Date().getFullYear()} Asturias en pareja</span>
      </footer>
    </main>
  );
}
