import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://asturias-en-pareja.netlify.app";
const pageUrl = \`\${siteUrl}/planes-en-pareja-en-asturias/\`;

export const metadata: Metadata = {
  title: "Planes en pareja en Asturias: experiencias para compartir",
  description:
    "Ideas para disfrutar Asturias en pareja: cultura sidrera, rutas de naturaleza, gastronomía, bienestar y experiencias diferentes. Elegid el plan según vuestro ritmo.",
  alternates: { canonical: "/planes-en-pareja-en-asturias/" },
  openGraph: {
    type: "article",
    url: "/planes-en-pareja-en-asturias/",
    title: "Planes en pareja en Asturias: experiencias para compartir",
    description:
      "Experiencias de sidra, naturaleza, gastronomía y bienestar para organizar una escapada en Asturias a vuestro ritmo.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": \`\${pageUrl}#article\`,
  headline: "Planes en pareja en Asturias: experiencias para compartir",
  description:
    "Ideas para disfrutar Asturias en pareja: cultura sidrera, rutas de naturaleza, gastronomía, bienestar y experiencias diferentes.",
  inLanguage: "es-ES",
  mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  publisher: { "@type": "Organization", "@id": \`\${siteUrl}/#organization\`, name: "Asturias en pareja", url: siteUrl },
};

const plans = [
  {
    number: "01",
    category: "CULTURA Y GASTRONOMÍA",
    title: "Conocer la sidra más allá del culín",
    place: "Villaviciosa · Gijón · Nava",
    description:
      "Una visita a un llagar permite entender el recorrido de la manzana, la elaboración y el escanciado. En Casa Trabanco, en Lavandera, la experiencia Orígenes recorre la bodega familiar y termina con una explicación del escanciado y una degustación. Si preferís una visita más centrada en la cultura sidrera, el Museo de la Sidra de Nava ofrece un recorrido por su historia y sus tradiciones.",
    bestFor: "Quienes disfrutan descubriendo un territorio a través de lo que se produce y se comparte en la mesa.",
    practical:
      "Las visitas funcionan con reserva y calendario propio. Comprobad horarios, duración y condiciones directamente antes de organizar el resto del día.",
    links: [
      { label: "Reservar Casa Trabanco", url: "https://reserva.sidraturismoasturias.es/es/actividad/origenes/visita-un-llagar" },
      { label: "Museo de la Sidra", url: "https://museodelasidra.com/es/" },
      { label: "Sidraturismo Asturias", url: "https://www.sidraturismoasturias.es/" },
    ],
  },
  {
    number: "02",
    category: "UN PLAN PARA COMPARTIR",
    title: "Caminar por una aldea y descubrir el mundo del queso",
    place: "Asiegu · Cabrales",
    description:
      "La Ruta'l Quesu y la Sidra propone acercarse a la vida de una aldea de montaña y a dos productos profundamente ligados al paisaje asturiano. El recorrido permite conocer el entorno, la tradición quesera y la cultura sidrera con explicaciones de personas vinculadas al territorio. Es un plan para dedicarle tiempo, no una parada rápida entre dos visitas.",
    bestFor: "Parejas que prefieren las historias locales, los paisajes rurales y las experiencias guiadas en grupos pequeños.",
    practical:
      "Consultad disponibilidad y reserva con la organización. Asiegu está en una zona de montaña: calculad el desplazamiento y no lo combinéis con demasiadas visitas lejanas.",
    links: [
      { label: "Información y reservas", url: "https://reserva.sidraturismoasturias.es/es/nuestras-actividades/" },
      { label: "Turismo Asturias · zona sidrera y costa oriental", url: "https://www.turismoasturias.es/turismo-rural/oriente/itinerario1" },
    ],
  },
  {
    number: "03",
    category: "NATURALEZA ACTIVA",
    title: "Bajar el Sella en canoa",
    place: "Arriondas · Parres",
    description:
      "El descenso del Sella es una actividad clásica de turismo activo, pero puede ser una experiencia compartida muy distinta a una jornada de visitas: río, pausas en las orillas y un ritmo marcado por el agua. No hace falta convertirlo en una competición; la clave es escoger el tramo y la duración que encajen con vuestra forma física y con las condiciones del día.",
    bestFor: "Quienes buscan una actividad al aire libre y no les importa mojarse ni dedicar varias horas al plan.",
    practical:
      "La actividad depende de la temporada, el caudal y las condiciones meteorológicas. Reservad con una empresa autorizada, seguid sus indicaciones y confirmad qué incluye el servicio y el transporte de regreso.",
    links: [
      { label: "Turismo Asturias · turismo activo", url: "https://www.turismoasturias.es/turismo-activo" },
      { label: "Turismo Asturias · planes en pareja", url: "https://www.turismoasturias.es/planes/en-pareja" },
    ],
  },
  {
    number: "04",
    category: "BIENESTAR",
    title: "Cambiar la montaña o la costa por unas horas de spa",
    place: "Las Caldas · Oviedo",
    description:
      "Hay escapadas en las que el mejor plan es no llenar la agenda. El entorno termal de Las Caldas, a pocos kilómetros de Oviedo, permite plantear una pausa de bienestar dentro de un viaje por el centro de Asturias. Puede encajar como cierre de una ruta urbana o como motivo principal de una noche especial.",
    bestFor: "Quienes quieren descansar, celebrar una ocasión o reservar un rato sin desplazamientos largos.",
    practical:
      "No todos los espacios termales tienen las mismas condiciones de acceso, edad, duración o reserva. Revisad qué circuito está disponible y qué incluye la tarifa antes de desplazaros.",
    links: [
      { label: "Las Caldas Villa Termal", url: "https://www.lascaldas.com/" },
    ],
  },
  {
    number: "05",
    category: "UNA VISITA DIFERENTE",
    title: "Descubrir cómo se hace una cerveza de manantial",
    place: "Borines · Piloña",
    description:
      "Ordum organiza visitas a su fábrica en el antiguo Balneario de Borines, con una explicación del proceso de elaboración y propuestas de degustación y maridaje. Es una alternativa a la experiencia sidrera y una forma de acercarse a otro proyecto gastronómico vinculado al territorio.",
    bestFor: "Parejas curiosas por los procesos artesanos y por probar algo distinto a las visitas habituales.",
    practical:
      "Las experiencias se ofrecen con reserva y distintas modalidades. Comprobad las fechas, el contenido de cada visita y las condiciones de consumo responsable.",
    links: [
      { label: "Ordum Experiences", url: "https://experiences.ordum.es/" },
    ],
  },
  {
    number: "06",
    category: "NATURALEZA SIN PRISAS",
    title: "Elegir una ruta corta y dejar espacio para improvisar",
    place: "Costa, valles y espacios naturales de Asturias",
    description:
      "No todas las experiencias tienen que contratarse. Un paseo costero, una senda fluvial o una ruta sencilla por un valle pueden ser el centro de una jornada si elegís un recorrido adecuado a vuestra forma física y a la meteorología. La mejor elección no siempre es la más famosa: es la que encaja con el tiempo disponible y os permite disfrutar sin mirar el reloj.",
    bestFor: "Quienes prefieren caminar, observar el paisaje y construir el día sobre la marcha.",
    practical:
      "Consultad la dificultad, el estado del itinerario y la previsión meteorológica en fuentes oficiales. En zonas protegidas, respetad la señalización y no os salgáis de los caminos.",
    links: [
      { label: "Turismo Asturias · naturaleza y senderismo", url: "https://www.turismoasturias.es/naturaleza" },
    ],
  },
];

export default function PlansPage() {
  return (
    <main className="plans-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, String.fromCharCode(92) + "u003c") }} />
      <header className="site-header plans-header">
        <Link className="wordmark" href="/" aria-label="Asturias en pareja, inicio">
          <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/4-dias-en-asturias-en-pareja/">Rutas</Link>
          <Link href="/nuestra-mirada/">La mirada</Link>
          <a href="#planes">Planes</a>
        </nav>
        <span className="header-note">GUÍA INDEPENDIENTE · ASTURIAS</span>
      </header>

      <section className="plans-hero">
        <div className="plans-hero-kicker"><span>CUADERNO DE EXPERIENCIAS</span><span>02 / PLANES PARA DOS</span></div>
        <p className="plans-overline">NO HACE FALTA HACERLO TODO</p>
        <h1>Planes en pareja<br /><em>en Asturias.</em></h1>
        <div className="plans-hero-bottom">
          <p>Una visita que os descubre algo nuevo, una comida que se alarga o unas horas de naturaleza. Elegid una experiencia que tenga sentido para vuestro viaje y dejad que el resto del día respire.</p>
          <a href="#elegir">Elegir por tipo de plan <span>↓</span></a>
        </div>
      </section>

      <section className="plans-intro" id="elegir">
        <div><span className="plans-index">ANTES DE ELEGIR</span><h2>El mejor plan no siempre es el más espectacular.</h2></div>
        <div className="plans-intro-copy">
          <p>En Asturias podéis pasar de una aldea sidrera a un río, de una ruta costera a una tarde termal. La distancia entre dos puntos del mapa no siempre cuenta toda la historia: carreteras, horarios, reservas y ganas de parar también forman parte del viaje.</p>
          <p>Por eso reunimos experiencias que se pueden convertir en el motivo de una jornada. No son una lista para completar en un fin de semana: escoged una o dos según la zona en la que estéis y el tiempo del que dispongáis.</p>
        </div>
      </section>

      <section className="plans-list" id="planes">
        <div className="plans-list-heading"><span>SEIS FORMAS DE COMPARTIR ASTURIAS</span><span>SELECCIÓN EDITORIAL</span></div>
        {plans.map((plan) => (
          <article className="plan-entry" key={plan.number}>
            <div className="plan-entry-aside"><span>{plan.number}</span><small>{plan.category}</small></div>
            <div className="plan-entry-main">
              <p className="plan-location">{plan.place}</p>
              <h2>{plan.title}</h2>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-entry-notes">
                <div><strong>Encaja especialmente si…</strong><p>{plan.bestFor}</p></div>
                <div><strong>Antes de organizarlo</strong><p>{plan.practical}</p></div>
              </div>
              <div className="plan-links">
                {plan.links.map((link) => <a href={link.url} key={link.label} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="plans-principle">
        <span>UNA REGLA SENCILLA</span>
        <p>Reservad primero aquello que da sentido al viaje. Dejad alrededor tiempo suficiente para llegar, comer, pasear y cambiar de idea si el día lo pide.</p>
      </section>

      <section className="plans-next">
        <div><span>SEGUIR ORGANIZANDO</span><h2>Una experiencia también necesita un buen recorrido.</h2><p>Si preferís una ruta ya ordenada por días, podéis empezar por una escapada corta o por un viaje de cuatro días.</p></div>
        <div className="plans-next-links">
          <Link href="/fin-de-semana-en-asturias-en-pareja/">Fin de semana en Asturias <span>↗</span></Link>
          <Link href="/4-dias-en-asturias-en-pareja/">Asturias en cuatro días <span>↗</span></Link>
          <Link href="/nuestra-mirada/">Cómo elegimos y recomendamos <span>↗</span></Link>
        </div>
      </section>

      <footer className="site-footer plans-footer">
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
