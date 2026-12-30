import type { Metadata } from "next";
import Link from "next/link";
import SeasonalGuide from "../components/SeasonalGuide";

const siteUrl = "https://asturias-en-pareja.netlify.app";
const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${siteUrl}/4-dias-en-asturias-en-pareja/#article`,
  headline: "Asturias en pareja en 4 días: qué ver y cómo organizar la ruta",
  description:
    "Una ruta de 4 días por Asturias en pareja con visitas concretas, playas, restaurantes, experiencias sidreras y alojamientos con personalidad. Del centro al oriente.",
  inLanguage: "es-ES",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${siteUrl}/4-dias-en-asturias-en-pareja/`,
  },
  publisher: {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Asturias en pareja",
    url: siteUrl,
  },
};

export const metadata: Metadata = {
  title: "Asturias en pareja en 4 días: qué ver y cómo organizar la ruta",
  description:
    "Una ruta de 4 días por Asturias en pareja con visitas concretas, playas, restaurantes, experiencias sidreras y alojamientos con personalidad. Del centro al oriente.",
  alternates: { canonical: "/4-dias-en-asturias-en-pareja/" },
  openGraph: {
    type: "article",
    url: "/4-dias-en-asturias-en-pareja/",
    title: "Asturias en pareja en 4 días: qué ver y cómo organizar la ruta",
    description:
      "Una ruta de 4 días por Asturias en pareja con visitas concretas, playas, restaurantes, experiencias sidreras y alojamientos con personalidad. Del centro al oriente.",
  },
};

const days = [
  {
    number: "01",
    region: "Centro de Asturias",
    title: "Oviedo: empezar el viaje caminando y terminarlo con vistas",
    intro:
      "El primer día no necesita grandes desplazamientos. Oviedo funciona especialmente bien para llegar, dejar el coche y recorrer el centro a pie. La propuesta es combinar el casco histórico con una visita al Naranco, en lugar de limitarse a pasear por las calles más conocidas.",
    morning: [
      "Comenzad en la plaza del Fontán y el mercado. Es una buena zona para tomar algo y entrar en el ritmo de la ciudad antes de recorrer el casco antiguo.",
      "Continuad hacia la plaza de la Constitución, la plaza de Trascorrales y la Catedral. No hace falta convertir la mañana en una carrera de monumentos: merece la pena detenerse en las plazas y calles pequeñas que conectan estos puntos.",
    ],
    afternoon: [
      "Reservad un rato para el monte Naranco y el conjunto prerrománico. Santa María del Naranco y San Miguel de Lillo ofrecen una visita cultural muy distinta a la del centro urbano. Comprobad los horarios de acceso antes de subir.",
      "Si preferís no hacer otra visita monumental, quedaos en la ciudad y alargad el paseo por el Campo de San Francisco y las calles comerciales del centro.",
    ],
    meal: "Para una comida o cena especial, Ca’ Suso trabaja la cocina asturiana desde una perspectiva contemporánea y con atención al producto. Si os apetece una comida más tradicional en pleno casco antiguo, El Fondín de Trascorrales es una alternativa. Y para una parada más informal durante el paseo, El Casto, en la plaza de Alfonso II, tiene una terraza con vistas directas a la Catedral: lo recomendaría sobre todo para tomar algo y disfrutar del ambiente, no como sustituto de una comida gastronómica. Son planes distintos; elegid según el momento del día.",
    mealLinks: [
      { label: "Ca’ Suso", url: "https://ca-suso.com/" },
      { label: "El Fondín de Trascorrales", url: "https://www.google.com/maps/search/?api=1&query=El+Fondin+de+Trascorrales+Oviedo" },
      { label: "El Casto · ubicación", url: "https://www.google.com/maps/search/?api=1&query=El+Casto+Oviedo" },
    ],
    together:
      "Una buena forma de cerrar el día es subir al Naranco al final de la tarde si el tiempo acompaña. No es una actividad organizada ni hace falta reservar: es simplemente cambiar el último paseo urbano por una panorámica de Oviedo y su entorno.",
    overnight: "Primera noche en Oviedo.",
    practical:
      "Dejad el coche aparcado durante la visita al centro. El Naranco sí requiere desplazamiento; agrupadlo en una sola salida para no perder tiempo entrando y saliendo de la ciudad.",
  },
  {
    number: "02",
    region: "Gijón y Lavandera",
    title: "Gijón: mar por la mañana y cultura sidrera por la tarde",
    intro:
      "La segunda jornada mezcla dos caras de Gijón: la ciudad abierta al Cantábrico y el paisaje rural de las parroquias del interior. Es una combinación más interesante que dedicar todo el día a recorrer el paseo marítimo.",
    morning: [
      "Empezad en Cimavilla y recorred sus calles hasta el Elogio del Horizonte. Después podéis bajar hacia la playa de San Lorenzo y continuar por el paseo si os apetece una mañana junto al mar.",
      "Si os interesa la historia y preferís una visita menos habitual, cambiad parte del paseo por el Parque Arqueológico-Natural de la Campa Torres. Es un antiguo asentamiento fortificado junto a la costa y la entrada es gratuita; consultad los horarios antes de ir.",
    ],
    afternoon: [
      "Salid hacia Lavandera, a unos diez kilómetros de Gijón, para conocer Casa Trabanco. La visita Orígenes explica la elaboración tradicional de la sidra e incluye degustación y un pequeño curso de escanciado.",
      "Si queréis dedicarle más tiempo, la experiencia Orígenes y Túnel de la Sidra añade un paseo por el entorno, las pomaradas y la visita a un antiguo túnel ferroviario utilizado como bodega. Dura aproximadamente dos horas y requiere reserva previa.",
    ],
    meal: "Casa Trabanco también tiene restaurante en el propio llagar, con cocina asturiana y producto de su huerta. Es una opción coherente si reserváis la visita y queréis concentrar la experiencia en el mismo lugar. Si preferís volver a Gijón y comer algo más informal, Andarica es una de las aperturas gastronómicas que más atención ha recibido en 2026: una barra de marisco y cocina de producto donde compartir nécoras, berberechos, conservas, platos de brasa y vinos. Para una cena de cocina japonesa con producto del Cantábrico, Fumu propone un menú omakase; sus turnos publicados son a las 15:00 y a las 22:15, por lo que conviene organizar el día alrededor de la reserva.",
    mealLinks: [
      { label: "Casa Trabanco: restaurante y visitas", url: "https://www.casatrabanco.com/" },
      { label: "Fumu: carta y reservas", url: "https://www.fumuomakase.es/" },
      { label: "Andarica · información y ubicación", url: "https://www.google.com/maps/search/?api=1&query=Andarica+Gijon" },
    ],
    together:
      "La visita al túnel de la sidra es la experiencia diferente de esta jornada: no es solo una degustación, sino una forma de conocer el paisaje de manzanos y una parte de la historia industrial y sidrera del concejo.",
    overnight: "Segunda noche en Oviedo.",
    practical:
      "Las visitas de Casa Trabanco tienen días y horarios según temporada. Consultad el calendario oficial y reservad antes de organizar el resto de la jornada. El recorrido ampliado incluye desniveles y escaleras.",
  },
  {
    number: "03",
    region: "Ribadesella y costa oriental",
    title: "Ribadesella: una cueva, un pueblo escondido y una playa protegida",
    intro:
      "Este día marca el cambio de base hacia el oriente. En vez de intentar visitar muchas playas, proponemos tres paradas que cuentan historias distintas: arte paleolítico, una carretera que atraviesa una cueva y un arenal protegido entre acantilados.",
    morning: [
      "Si viajáis entre marzo y octubre y conseguís entrada, empezad por la cueva de Tito Bustillo. La visita al panel principal es guiada, tiene aforo muy reducido y no está disponible todo el año; reservad con antelación y comprobad el calendario de la temporada.",
      "Acercaos después a la Cuevona de Cueves, a unos cinco kilómetros de Ribadesella. Es una cavidad natural de unos 300 metros que constituye el acceso al pueblo. La visita es gratuita, pero el paso de vehículos está restringido a residentes: respetad la señalización y las zonas de aparcamiento.",
    ],
    afternoon: [
      "Terminad la parte de costa en la playa de Vega y el desfiladero de Entrepeñes. El conjunto está protegido por sus valores geológicos y naturales; utilizad los accesos habilitados y evitad pisar la vegetación de las dunas.",
      "Si el mar está movido y las condiciones son seguras, podéis sustituir parte de la tarde por una visita a los Bufones de Pría. El fenómeno se aprecia mejor con fuerte marejada, pero nunca hay que acercarse al borde de los acantilados ni situarse sobre las grietas.",
    ],
    meal: "Para convertir la parada en la playa de Vega en una comida especial, Güeyu Mar trabaja pescados y mariscos del Cantábrico y está junto al arenal. Recomienda reservar por teléfono. Si preferís quedaros en Ribadesella, Quince Nudos es una opción de cocina marinera y arroces; La Huertona ofrece una propuesta de mercado y brasa cerca de Tito Bustillo. Para una comida diferente, a unos cinco minutos del centro de Ribadesella, Las Terrazas de Sardalla combina cocina de mercado, producto de mar y montaña y espacios ajardinados. Cuenta con Solete Guía Repsol y recomendación de Traveler; comprobad su calendario de apertura y reservad antes de desplazaros.",
    mealLinks: [
      { label: "Güeyu Mar: información y reservas", url: "https://gueyumar.es/reservas/" },
      { label: "Quince Nudos", url: "https://www.google.com/maps/search/?api=1&query=Quince+Nudos+Ribadesella" },
      { label: "La Huertona", url: "https://www.google.com/maps/search/?api=1&query=La+Huertona+Ribadesella" },
      { label: "Las Terrazas de Sardalla · web y reservas", url: "https://lasterrazasdesardalla.com/" },
    ],
    together:
      "La Cuevona es una de esas paradas que se recuerdan precisamente porque no se parece a una visita monumental convencional. Combinadla con un paseo por Vega y tendréis una jornada variada sin encadenar demasiados kilómetros.",
    overnight: "Tercera noche en el entorno de Ribadesella, Nueva o Llanes.",
    practical:
      "La visita a Tito Bustillo está sujeta a temporada, cupo y reserva. La Cuevona es una vía de acceso a un pueblo habitado, no una carretera turística para atravesar en coche.",
  },
  {
    number: "04",
    region: "Cangas de Onís y Covadonga",
    title: "Picos de Europa: elegir bien entre los Lagos y un día más tranquilo",
    intro:
      "El último día se reserva para el interior del oriente. Covadonga y los Lagos son una visita muy conocida, pero no siempre encajan igual: el acceso depende de la época, la regulación y la meteorología. La jornada debe organizarse alrededor de esas condiciones, no al revés.",
    morning: [
      "Salid temprano hacia Cangas de Onís y continuad hasta Covadonga. Si tenéis previsto subir a los Lagos, comprobad el plan de acceso vigente, los aparcamientos habilitados y la hora del autobús. En los periodos regulados no se permite subir con vehículo particular.",
      "Si el acceso está disponible y el tiempo acompaña, dedicad la mañana a los Lagos Enol y Ercina, sin saliros de los caminos señalizados. Llevad ropa de abrigo y calzado adecuado incluso en meses cálidos.",
    ],
    afternoon: [
      "A la vuelta, reservad tiempo para el Santuario de Covadonga y para pasear por Cangas de Onís. No intentéis añadir otra gran excursión: después de varios días de carretera, es mejor dejar espacio para comer con calma y emprender el regreso.",
      "Si no podéis o no queréis subir a los Lagos, convertid la jornada en un recorrido más pausado por Covadonga y Cangas. Otra alternativa es dedicar el día a Llanes y los Bufones de Pría, especialmente si preferís seguir explorando la costa.",
    ],
    meal: "En Cangas de Onís, La Sifonería es una opción informal para sidra, vermú y raciones asturianas. Para una comida más pausada, El Molín de la Pedrera trabaja cocina regional con producto de la zona y algunos platos actualizados; entre sus especialidades figuran el crujiente de Cabrales con avellanas y el rabo de toro con parmentier de Gamonéu. Si os apetece comer junto al entorno del Puente Romano, La Peskatería combina mariscos, pescados y arroces. Son tres estilos distintos; consultad la carta y reservad especialmente si queréis comer en El Molín.",
    mealLinks: [
      { label: "La Sifonería", url: "https://www.google.com/maps/search/?api=1&query=La+Sifoneria+Cangas+de+Onis" },
      { label: "La Peskatería", url: "https://www.google.com/maps/search/?api=1&query=La+Peskateria+Cangas+de+Onis" },
      { label: "El Molín de la Pedrera · web y reservas", url: "https://elmolindelapedrera.com/" },
    ],
    together:
      "El plan en pareja aquí no consiste en añadir actividades por añadirlas: consiste en escoger una sola gran visita de montaña y disfrutarla sin prisas. Si el día está despejado, los Lagos; si no, una jornada corta entre Covadonga y Cangas será una mejor decisión.",
    overnight: "Fin de la ruta. Si el regreso es largo, valorad añadir una noche en Asturias.",
    practical:
      "La regulación de los Lagos cambia según fechas y afluencia. Consultad siempre la información oficial el día de planificar y comprad el transporte con antelación cuando sea necesario.",
  },
];

const accommodation = [
  {
    area: "Primera base · noches 1 y 2",
    title: "Oviedo: dormir en el centro o convertir el hotel en parte del viaje",
    text:
      "Si queréis salir a cenar y recorrer la ciudad a pie, elegid un alojamiento céntrico. Si preferís que el hotel sea también un plan, podéis dormir fuera del centro y reservar un rato para el spa o para disfrutar del entorno.",
    options: [
      {
        name: "Princesa Munia Hotel & Spa",
        detail:
          "Una opción céntrica para combinar visitas a pie con un rato de spa. Encaja si no queréis depender del coche por la noche.",
        url: "https://www.hotelprincesamunia.com/",
      },
      {
        name: "Castillo del Bosque La Zoreda",
        detail:
          "Una estancia de carácter señorial en un entorno arbolado a las afueras de Oviedo. Tiene sentido si buscáis una noche especial y os movéis en coche.",
        url: "https://www.castillodelbosquelazoreda.com/",
      },
    ],
  },
  {
    area: "Segunda base · tercera noche (y una noche extra si ampliáis el viaje)",
    title: "Oriente: elegir entre dormir bajo las estrellas o en una casona rural",
    text:
      "Para esta parte de la ruta, buscad una base entre Ribadesella y Llanes. Así tendréis a mano la costa oriental y podréis salir hacia Cangas de Onís sin cruzar Asturias de un extremo a otro.",
    options: [
      {
        name: "Burbujas del Sella",
        detail:
          "Un glamping en Meluerda, Ribadesella, pensado para dormir en un entorno privado y observar el cielo. Es la alternativa más singular si os apetece que el alojamiento sea una experiencia.",
        url: "https://burbujasdelsella.com/",
      },
      {
        name: "Hotel Rural Valleoscuru",
        detail:
          "En Tresgrandas, concejo de Llanes. Tiene llagar propio, habitaciones con personalidad y experiencias ligadas a la sidra; una buena elección si os interesa el entorno rural.",
        url: "https://www.valleoscuru.com/",
      },
      {
        name: "Hotel Rural Arredondo",
        detail:
          "Una quintana asturiana rehabilitada, rodeada de una finca amplia a los pies de la sierra del Cuera. Algunas suites cuentan con chimenea y bañera de hidromasaje.",
        url: "https://www.hotelrural-arredondo.com/",
      },
    ],
  },
];

export default function FourDaysPage() {
  return (
    <main className="guide-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData).replace(/</g, String.fromCharCode(92) + "u003c") }} />
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Asturias en pareja, inicio">
          <span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">en pareja</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
          <a href="#resumen">Resumen</a>
          <a href="#itinerario">Itinerario</a>
          <a href="#planes-extra">Planes para dos</a>
          <a href="#estaciones">Según la estación</a>
          <a href="#dormir">Dónde dormir</a>
        </nav>
        <span className="header-note">GUÍA DE VIAJE · 4 DÍAS</span>
      </header>

      <section className="guide-hero">
        <div className="guide-breadcrumb">
          <Link href="/">Inicio</Link><span>/</span><span>Rutas por Asturias</span><span>/</span><span>4 días en pareja</span>
        </div>
        <div className="guide-hero-grid">
          <div>
            <p className="guide-kicker">ITINERARIO · CENTRO Y ORIENTE DE ASTURIAS</p>
            <h1>Asturias en pareja en 4 días: qué ver y cómo organizar la ruta</h1>
            <p className="guide-deck">
              Cuatro días para combinar una ciudad histórica, una jornada junto al Cantábrico,
              una costa llena de rincones singulares y una última escapada a los Picos de Europa.
              Con restaurantes concretos, experiencias que merece la pena reservar y alojamientos
              que también forman parte del viaje.
            </p>
            <div className="guide-facts">
              <div><strong>4 días</strong><span>Duración orientativa</span></div>
              <div><strong>2 bases</strong><span>Para no cambiar cada noche</span></div>
              <div><strong>En coche</strong><span>La opción más práctica</span></div>
              <div><strong>Centro + oriente</strong><span>Una ruta sin cruzar toda Asturias</span></div>
            </div>
          </div>
          <aside className="guide-summary">
            <p className="guide-summary-label">LA IDEA DEL VIAJE</p>
            <p className="guide-summary-title">Menos paradas. Mejores elecciones.</p>
            <p>No se trata de coleccionar pueblos y playas. Se trata de combinar lugares conocidos con experiencias concretas, comer bien y reservar tiempo para disfrutar del alojamiento y de cada zona.</p>
            <a href="#itinerario">Ver el recorrido completo <span>↓</span></a>
          </aside>
        </div>
      </section>

      <nav className="guide-index" aria-label="Contenido de la guía">
        <span>EN ESTA GUÍA</span>
        <a href="#resumen">La ruta en un vistazo</a>
        <a href="#itinerario">Día a día</a>
        <a href="#planes-extra">Planes para dos</a>
        <a href="#estaciones">Según la estación</a>
        <a href="#dormir">Alojamientos</a>
        <a href="#consejos">Consejos</a>
      </nav>

      
      <section className="guide-quickview" id="resumen" aria-labelledby="quickview-title">
        <div className="quickview-heading">
          <span className="guide-section-no">LA RUTA EN UN VISTAZO</span>
          <h2 id="quickview-title">Cuatro días. Tres noches. Dos bases.</h2>
          <p>Una primera lectura para saber si este recorrido encaja con vuestro viaje. Después podéis entrar directamente en el día que os interese.</p>
        </div>
        <div className="quickview-content">
          <div className="quickview-days">
            <a href="#dia-01"><span>01</span><div><strong>Oviedo</strong><small>Casco histórico y monte Naranco</small></div><b>↗</b></a>
            <a href="#dia-02"><span>02</span><div><strong>Gijón y Lavandera</strong><small>Mar, cultura y experiencia sidrera</small></div><b>↗</b></a>
            <a href="#dia-03"><span>03</span><div><strong>Ribadesella y costa oriental</strong><small>Tito Bustillo, Cuevona y playa de Vega</small></div><b>↗</b></a>
            <a href="#dia-04"><span>04</span><div><strong>Cangas de Onís y Covadonga</strong><small>Lagos si el acceso y el tiempo acompañan</small></div><b>↗</b></a>
          </div>
          <aside className="quickview-aside">
            <span className="quickview-aside-label">LO ESENCIAL</span>
            <dl>
              <div><dt>Cómo moverse</dt><dd>En coche</dd></div>
              <div><dt>Dónde dormir</dt><dd>2 noches en Oviedo + 1 en el oriente</dd></div>
              <div><dt>Para quién</dt><dd>Una primera escapada con ciudad, costa y montaña</dd></div>
              <div><dt>Un consejo</dt><dd>Reservad con antelación las visitas con aforo limitado</dd></div>
            </dl>
            <a href="#consejos">Ver todos los consejos <span>↓</span></a>
          </aside>
        </div>
      </section>

      <section className="guide-prelude" id="antes-de-salir">
        <div className="guide-prelude-heading">
          <span className="guide-section-no">00 / PLANTEAMIENTO</span>
          <h2>La ruta está pensada para disfrutar, no para pasar el día en el coche.</h2>
        </div>
        <div className="guide-prelude-copy">
          <p>La propuesta empieza en Oviedo y avanza hacia el oriente. Las dos primeras noches se hacen en Oviedo y la tercera, en el entorno de Ribadesella o Llanes. El cuarto día se dedica a Covadonga y Cangas de Onís antes de emprender el regreso. Si preferís no cerrar el viaje con prisas, podéis añadir una cuarta noche en el oriente.</p>
          <p>Es una ruta para quienes viajan en coche y quieren combinar imprescindibles con algunas visitas menos habituales. No pretende cubrir toda Asturias: el occidente, los Oscos y buena parte de la montaña central merecen otro viaje.</p>
          <div className="guide-route-line">
            <span>OVIEDO</span><i /><span>GIJÓN</span><i /><span>RIBADESELLA</span><i /><span>COVADONGA</span>
          </div>
        </div>
      </section>

      <section className="guide-itinerary" id="itinerario">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">01 / EL ITINERARIO</span><h2>Cuatro días, cuatro maneras de conocer Asturias.</h2></div>
          <p>El orden permite avanzar desde el centro hacia el oriente. Cada día tiene una visita principal y una alternativa para no convertir el viaje en una lista interminable.</p>
        </div>

        {days.map((day) => (
          <article className="guide-day" id={`dia-${day.number}`} key={day.number}>
            <div className="guide-day-aside">
              <span className="guide-day-number">{day.number}</span>
              <span className="guide-day-region">{day.region}</span>
              <span className="guide-day-sleep">{day.overnight}</span>
            </div>
            <div className="guide-day-content">
              <h3>{day.title}</h3>
              <p className="guide-day-intro">{day.intro}</p>
              <div className="guide-day-columns">
                <div>
                  <h4>Por la mañana</h4>
                  <ul>{day.morning.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <h4>Por la tarde</h4>
                  <ul>{day.afternoon.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
              <div className="guide-recommendation">
                <span className="guide-label">DÓNDE COMER</span>
                <p>{day.meal}</p>
                <div className="guide-text-links">
                  {day.mealLinks.map((link) => (
                    <a href={link.url} key={link.label} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                  ))}
                </div>
              </div>
              <div className="guide-couple-note">
                <span className="guide-label">EL PLAN PARA DOS</span>
                <p>{day.together}</p>
              </div>
              <div className="guide-practical">
                <strong>Antes de ir</strong>
                <p>{day.practical}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <SeasonalGuide
        eyebrow="02 / ASTURIAS SEGÚN LA ESTACIÓN"
        title="La misma ruta, cuatro maneras de vivirla."
        intro="El recorrido puede mantenerse, pero no hace falta vivirlo igual. Elegid la época del año y ajustad una o dos experiencias: la floración de las pomaradas, la costa en verano, la cultura sidrera en otoño o un plan más recogido cuando llega el invierno."
        seasons={[
          {
            name: "Primavera",
            period: "MARZO · ABRIL · MAYO",
            note: "Pomaradas en flor y primeras visitas de temporada",
            title: "Seguid el rastro de la floración.",
            description: "La primavera transforma el paisaje de los manzanos. Es un buen momento para fijarse en las pomaradas del entorno rural y combinar ese paseo con una experiencia sidrera. En el oriente, la cueva de Tito Bustillo suele iniciar su temporada de visitas en marzo, aunque las fechas y los cupos se publican cada año.",
            ideas: [
              "En Lavandera, reservad Casa Trabanco si queréis conocer el proceso de elaboración de la sidra y su entorno de pomaradas.",
              "Si vais a Ribadesella, comprobad el calendario de Tito Bustillo y reservad la visita guiada antes de organizar el día."
            ],
            adjustment: "Mantened el itinerario, pero dad prioridad a la visita de Tito Bustillo si está abierta. La floración depende de la evolución de la primavera y no tiene una fecha fija.",
            links: [
              { label: "La sidra y su ciclo estacional", url: "https://www.turismoasturias.es/gastronomia/sidra" },
              { label: "Temporada y entradas de Tito Bustillo", url: "https://www.centrotitobustillo.com/es/horarios-y-tarifas-cueva-de-tito-bustillo" }
            ]
          },
          {
            name: "Verano",
            period: "JUNIO · JULIO · AGOSTO",
            note: "Más horas de luz, playas y accesos regulados",
            title: "Aprovechad el día, no intentéis abarcar más.",
            description: "Es la época más sencilla para combinar costa y montaña, pero también la de mayor afluencia. Rodiles, Vega y los paseos junto al mar ganan protagonismo; los Lagos de Covadonga, por su parte, pueden estar sujetos a planes especiales de acceso.",
            ideas: [
              "En Gijón y Ribadesella, reservad tiempo para el paseo marítimo o la playa, preferiblemente a primera hora o al final de la tarde.",
              "Si subís a los Lagos, consultad el plan de transporte y acceso vigente antes de salir; no deis por hecho que podréis llegar en coche."
            ],
            adjustment: "Adelantad la visita a Covadonga y los Lagos, y dejad las playas para las horas más amables. Reservad con antelación restaurantes y actividades con plazas limitadas.",
            links: [
              { label: "Acceso oficial a los Lagos de Covadonga", url: "https://www.turismoasturias.es/organiza-tu-viaje/como-llegar/acceso-a-lagos" }
            ]
          },
          {
            name: "Otoño",
            period: "SEPTIEMBRE · OCTUBRE · NOVIEMBRE",
            note: "La temporada de la manzana y la sidra",
            title: "Haced que la sidra sea parte del viaje.",
            description: "Octubre y noviembre están ligados a la maduración y recogida de la manzana. La experiencia sidrera adquiere otro sentido en esta época: no es solo probar una bebida, sino acercarse al paisaje y al trabajo que hay detrás de ella.",
            ideas: [
              "Reservad una visita en Casa Trabanco y preguntad qué actividades vinculadas a la temporada están disponibles en vuestras fechas.",
              "En el oriente, los días más tranquilos permiten disfrutar de Ribadesella, la playa de Vega o los pueblos sin tanta presión de visitantes."
            ],
            adjustment: "Conservad la jornada de Gijón y Lavandera, pero convertid la visita al llagar en una de las reservas centrales del viaje. La recogida y las actividades concretas dependen de la campaña anual.",
            links: [
              { label: "El ciclo de la manzana y la sidra", url: "https://www.turismoasturias.es/gastronomia/sidra" },
              { label: "Visitas de Casa Trabanco", url: "https://www.sidratrabanco.com/sidra-turismo" }
            ]
          },
          {
            name: "Invierno",
            period: "DICIEMBRE · ENERO · FEBRERO",
            note: "Menos costa, más sobremesa y planes flexibles",
            title: "No forcéis la montaña si el tiempo no acompaña.",
            description: "Los días son más cortos y la meteorología puede condicionar los desplazamientos. El viaje funciona mejor si alternáis paseos urbanos, gastronomía y una experiencia reservada, dejando la costa expuesta y la subida a los Lagos para una ventana segura.",
            ideas: [
              "Aprovechad Oviedo y Gijón para recorrer sus cascos históricos sin depender de una jornada completa al aire libre.",
              "Consultad la apertura de Casa Trabanco y de los restaurantes con antelación: los horarios y las visitas pueden cambiar en temporada baja."
            ],
            adjustment: "Mantened los dos primeros días, pero tratad el cuarto como una jornada flexible. Si hay nieve, hielo, niebla o viento fuerte, sustituid la subida a los Lagos por Covadonga y Cangas de Onís, sin añadir desplazamientos innecesarios.",
            links: [
              { label: "Información de visitas de Casa Trabanco", url: "https://www.sidratrabanco.com/sidra-turismo" }
            ]
          }
        ]}
      />

      <section className="guide-stays" id="dormir">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">02 / DÓNDE DORMIR</span><h2>Dos bases bien elegidas hacen mejor el viaje.</h2></div>
          <p>La ubicación importa, pero en una escapada en pareja el alojamiento también puede ser parte del plan. Estas opciones responden a estilos diferentes; comprobad siempre disponibilidad, servicios y condiciones antes de reservar.</p>
        </div>
        {accommodation.map((base, index) => (
          <div className="guide-base" key={base.area}>
            <div className="guide-base-heading">
              <span>{base.area}</span>
              <h3>{base.title}</h3>
              <p>{base.text}</p>
            </div>
            <div className="guide-stay-list">
              {base.options.map((option, optionIndex) => (
                <article className="guide-stay" key={option.name}>
                  <span className="guide-stay-number">0{optionIndex + 1}</span>
                  <div><h4>{option.name}</h4><p>{option.detail}</p></div>
                  <a href={option.url} target="_blank" rel="noopener noreferrer">Web oficial ↗</a>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="guide-extras" id="planes-extra">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">03 / EXPERIENCIAS PARA COMPARTIR</span><h2>Planes diferentes para disfrutar Asturias en pareja.</h2></div>
          <p>El itinerario marca el camino, pero no tiene por qué ser el único plan. Estas propuestas permiten darle otro carácter a la escapada: una visita especial, una pausa para dos o una noche que forme parte del recuerdo.</p>
        </div>
        <div className="guide-extra-list">
          <article><span>01 · HISTORIA Y PAISAJE</span><h3>La Campa Torres, en Gijón</h3><p>Un recinto fortificado marítimo con restos arqueológicos y vistas sobre la costa. Es una alternativa cultural al recorrido más habitual por el centro de Gijón y la entrada es gratuita.</p><a href="https://www.turismoasturias.es/descubre/cultura/museos-y-espacios-culturales/castros-y-espacios-arqueologicos/parque-arqueologico-natural-de-la-campa-torres" target="_blank" rel="noopener noreferrer">Consultar horarios oficiales ↗</a></article>
          <article><span>02 · CULTURA SIDRERA</span><h3>El túnel de la sidra de Casa Trabanco</h3><p>Una visita que une la elaboración de sidra, las pomaradas de Lavandera y un antiguo túnel ferroviario reutilizado como bodega. Requiere reserva y la visita ampliada incluye desniveles y escaleras.</p><a href="https://www.sidratrabanco.com/sidra-turismo" target="_blank" rel="noopener noreferrer">Ver visitas y horarios ↗</a></article>
          <article><span>03 · COSTA Y GEOLOGÍA</span><h3>Los Bufones de Pría</h3><p>El agua y el aire salen a presión por las chimeneas naturales cuando el mar golpea con fuerza. El espectáculo depende del estado de la mar: no es una atracción que pueda garantizarse cualquier día.</p><a href="https://www.turismoasturias.es/descubre/naturaleza/otros-espacios/bufones/bufones-de-pria" target="_blank" rel="noopener noreferrer">Cómo llegar y qué tener en cuenta ↗</a></article>
          <article><span>04 · ARTE PALEOLÍTICO</span><h3>La cueva de Tito Bustillo</h3><p>Una visita guiada de aforo muy limitado para conocer uno de los grandes conjuntos de arte rupestre paleolítico. La cueva abre solo durante una parte del año y exige reservar con antelación.</p><a href="https://www.centrotitobustillo.com/es/visita-la-cueva-de-tito-bustillo" target="_blank" rel="noopener noreferrer">Consultar temporada y entradas ↗</a></article>
          <article><span>05 · UNA NOCHE DISTINTA</span><h3>Dormir en un glamping en el entorno de Ribadesella</h3><p>Burbujas del Sella plantea una forma diferente de pasar la noche: un alojamiento singular en Meluerda, pensado para disfrutar del entorno y del cielo. Puede ser el motivo para alargar la escapada una noche más.</p><a href="https://burbujasdelsella.com/" target="_blank" rel="noopener noreferrer">Conocer Burbujas del Sella ↗</a></article>
          <article><span>06 · PAUSA Y BIENESTAR</span><h3>Reservar un rato de spa en Oviedo</h3><p>Si preferís bajar el ritmo después de las visitas, el Princesa Munia Hotel &amp; Spa permite combinar una ubicación céntrica con un momento de descanso. Comprobad qué circuitos y servicios están disponibles para visitantes que no se alojan allí.</p><a href="https://www.hotelprincesamunia.com/" target="_blank" rel="noopener noreferrer">Consultar servicios del hotel ↗</a></article>
        </div>
      </section>

      <section className="guide-advice" id="consejos">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">04 / ORGANIZACIÓN PRÁCTICA</span><h2>Lo que conviene decidir antes de arrancar.</h2></div>
          <p>Pequeñas decisiones que evitan perder tiempo y ayudan a que el viaje salga mejor.</p>
        </div>
        <div className="guide-advice-grid">
          <article><h3>¿Hace falta coche?</h3><p>Para esta ruta, sí es la opción más cómoda. Permite combinar ciudades, playas, alojamientos rurales y visitas fuera de los núcleos urbanos. En Oviedo y Gijón podéis dejarlo aparcado durante los paseos por el centro.</p></article>
          <article><h3>¿Cuándo hacerla?</h3><p>Primavera y comienzos de otoño suelen permitir combinar costa y montaña con menos presión que en los momentos de mayor afluencia. En verano hay más servicios, pero también más tráfico, reservas y regulación de accesos.</p></article>
          <article><h3>¿Y si llueve?</h3><p>Priorizad Oviedo, el Centro de Arte Rupestre, la visita a un llagar y una comida reservada. Dejad las playas, los acantilados y los Lagos para la ventana meteorológica más favorable. No forcéis una visita de costa con mala mar.</p></article>
          <article><h3>¿Se puede hacer sin cambiar de hotel?</h3><p>Sí, pero no es la opción más cómoda. Mantener una sola base en Oviedo o en el oriente añade desplazamientos. Las dos bases propuestas equilibran mejor el recorrido y evitan hacer maletas cada mañana.</p></article>
        </div>
        <div className="guide-warning">
          <strong>Importante: Lagos de Covadonga</strong>
          <p>El acceso de vehículos particulares se restringe en determinados periodos y puede haber regulaciones adicionales por afluencia. Consultad el <a href="https://www.turismoasturias.es/organiza-tu-viaje/como-llegar/acceso-a-lagos" target="_blank" rel="noopener noreferrer">plan oficial de acceso a los Lagos</a> antes de salir. No planifiquéis la jornada basándoos en información de años anteriores.</p>
        </div>
      </section>


      <section className="guide-decision">
        <div><span className="guide-section-no">UNA DECISIÓN ANTES DE RESERVAR</span><h2>No intentéis convertir los cuatro días en una lista de obligaciones.</h2></div>
        <div className="guide-decision-steps">
          <article><span>01</span><div><h3>Reservad primero lo que tiene aforo.</h3><p>Tito Bustillo y las visitas guiadas a llagares condicionan el horario. Comprobad calendario y disponibilidad antes de cerrar el resto del día.</p></div></article>
          <article><span>02</span><div><h3>Elegid una comida especial, no cuatro.</h3><p>Una reserva gastronómica importante puede marcar el ritmo de una jornada. Para las demás comidas, dejad margen para decidir según dónde os encontréis.</p></div></article>
          <article><span>03</span><div><h3>Proteged el tiempo de carretera y las pausas.</h3><p>La ruta cambia de base una vez. Evitad añadir desvíos largos a días que ya incluyen visitas con horario o accesos sujetos a regulación.</p></div></article>
        </div>
      </section>

      <section className="guide-faq">
        <span className="guide-section-no">05 / DUDAS FRECUENTES</span>
        <h2>Antes de organizar cuatro días en Asturias en pareja</h2>
        <details><summary>¿Es suficiente con cuatro días para conocer Asturias?</summary><p>Son suficientes para una primera ruta por el centro y el oriente, pero no para conocer toda la región. Esta propuesta deja fuera el occidente, los Oscos y muchas zonas de montaña para evitar un recorrido demasiado ambicioso.</p></details>
        <details><summary>¿Dónde es mejor alojarse: Oviedo, Gijón o Ribadesella?</summary><p>Para este itinerario, Oviedo funciona como primera base por su posición central y Ribadesella o Llanes como segunda base para explorar el oriente. Gijón se visita durante el día sin necesidad de cambiar allí de alojamiento.</p></details>
        <details><summary>¿Qué planes son más especiales para hacer en pareja?</summary><p>Depende de vuestros gustos: una visita a un llagar, una comida en un restaurante de producto, dormir en un glamping o recorrer una playa protegida son experiencias distintas. Lo importante es escoger una o dos y dejar tiempo para disfrutarlas.</p></details>
        <details><summary>¿Hay que reservar restaurantes y actividades?</summary><p>Conviene reservar las experiencias con aforo limitado, como Tito Bustillo y las visitas a llagares, además de los restaurantes que queráis convertir en una comida especial. Revisad horarios y condiciones directamente con cada establecimiento.</p></details>
      </section>

      <section className="weekend-related">
        <span className="guide-section-no">OTRA FORMA DE DESCUBRIR ASTURIAS</span>
        <h2>¿Solo tenéis un fin de semana?</h2>
        <p>Si buscáis una escapada más corta, hemos preparado una ruta de dos días entre Villaviciosa, Tazones, Rodiles y Lastres, con una sola base y tiempo para disfrutar de cada parada.</p>
        <Link href="/fin-de-semana-en-asturias-en-pareja/">Ver la escapada de fin de semana <span>↗</span></Link>
      </section>

      <section className="guide-next-reading">
        <span className="guide-section-no">SEGUIR DESCUBRIENDO</span>
        <div><h2>El recorrido es solo una parte del viaje.</h2><p>Si queréis elegir una experiencia concreta o conocer el criterio detrás de nuestras recomendaciones, podéis continuar por estas dos páginas.</p></div>
        <div className="guide-next-links">
          <Link href="/planes-en-pareja-en-asturias/">Planes en pareja en Asturias <span>↗</span></Link>
          <Link href="/nuestra-mirada/">Nuestra mirada y criterios editoriales <span>↗</span></Link>
        </div>
      </section>

      <section className="guide-end">
        <p>ASTURIAS EN PAREJA · GUÍA DE VIAJE</p>
        <h2>Cuatro días son el principio. Dejad algo pendiente para volver.</h2>
        <Link href="/">Volver a Asturias en pareja <span>↗</span></Link>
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
