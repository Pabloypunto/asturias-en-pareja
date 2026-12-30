import type { Metadata } from "next";
import Link from "next/link";
import SeasonalGuide from "../components/SeasonalGuide";

const siteUrl = "https://asturias-en-pareja.netlify.app";
const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${siteUrl}/fin-de-semana-en-asturias-en-pareja/#article`,
  headline: "Fin de semana en Asturias en pareja: una ruta de 2 días entre Villaviciosa y Lastres",
  description: "Una escapada de fin de semana por Asturias en pareja, con dos días entre Villaviciosa, Tazones, la ría, Rodiles y Lastres. Qué ver, dónde comer y cómo organizarla sin prisas.",
  inLanguage: "es-ES",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${siteUrl}/fin-de-semana-en-asturias-en-pareja/`,
  },
  publisher: {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Asturias en pareja",
    url: siteUrl,
  },
};

export const metadata: Metadata = {
  title: "Fin de semana en Asturias en pareja: ruta de 2 días",
  description: "Qué hacer un fin de semana en Asturias en pareja: una ruta de 2 días entre Villaviciosa, Tazones, Rodiles y Lastres, con restaurantes, sidra y consejos prácticos.",
  alternates: { canonical: "/fin-de-semana-en-asturias-en-pareja/" },
  openGraph: {
    type: "article",
    url: "/fin-de-semana-en-asturias-en-pareja/",
    title: "Fin de semana en Asturias en pareja: ruta de 2 días",
    description: "Una escapada de 48 horas entre Villaviciosa, Tazones, la ría, Rodiles y Lastres. Qué merece la pena y cómo organizarlo.",
  },
};

const days = [
  {
    number: "01",
    region: "Villaviciosa · Tazones · Rodiles",
    title: "Una ría, un pueblo marinero y una tarde junto al Cantábrico",
    intro: "El sábado no hace falta empezar acumulando kilómetros. La idea es entrar poco a poco en el paisaje de la comarca: primero Villaviciosa, después Tazones y, si el tiempo acompaña, terminar junto a la ría o en la playa de Rodiles. Son lugares próximos, pero cada uno ofrece una experiencia distinta.",
    morning: [
      "Comenzad en Villaviciosa con un paseo por el casco urbano y la plaza del Ayuntamiento. Merece la pena detenerse en la arquitectura tradicional y en las calles del centro antes de salir hacia la costa. Si os apetece desayunar con calma, este es el momento de hacerlo: no conviene llegar a Tazones con el día ya convertido en una carrera.",
      "Desde Villaviciosa, conducid hasta Tazones. El atractivo del pueblo no está en pasar de largo para hacer una fotografía del puerto, sino en bajar por sus calles, observar las casas marineras, acercarse a los barrios de San Roque y San Miguel y dedicar un rato al muelle. Es pequeño; precisamente por eso funciona mejor sin prisas.",
      "Si os interesa el contexto histórico, Tazones está vinculado al desembarco de Carlos V en 1517. La historia forma parte de la identidad del pueblo, aunque la visita se disfruta sobre todo caminando y entendiendo su relación con el mar.",
    ],
    afternoon: [
      "Después de comer, elegid entre dos planes cercanos. Si preferís paisaje de marisma y aves, acercaos a la ría de Villaviciosa y a los puntos de observación habilitados. Es un espacio protegido y su interés cambia con las mareas, la época del año y las aves presentes; llevad prismáticos si tenéis y evitad saliros de los itinerarios señalizados.",
      "Si os apetece terminar junto al mar, id a la playa de Rodiles. El arenal y su sistema dunar forman uno de los paisajes costeros más reconocibles del concejo. Podéis caminar por los accesos y pasarelas habilitados, sin atravesar la vegetación dunar. En días de oleaje fuerte, quedaos en las zonas seguras y respetad las indicaciones.",
      "No intentéis hacer los dos planes a fondo. La ría y Rodiles pueden combinarse en una misma tarde si el día es largo, pero la gracia de esta escapada está en dejar espacio para parar.",
    ],
    meal: "Para una comida marinera en Tazones, una opción concreta es El Portal de Tazones, en San Roque. Trabaja pescados y mariscos a la parrilla y arroces; el arroz con bogavante aparece con frecuencia entre las recomendaciones de viajeros y foodies. Es una comida para sentarse sin prisa, no una parada rápida, y conviene reservar y confirmar el horario por teléfono antes de ir. Si buscáis algo más íntimo, El Centollu es un comedor pequeño con vistas al puerto y una carta centrada en pescado y marisco; comprobad también su disponibilidad. Si preferís una propuesta gastronómica más contemporánea, Navaja Concept, en Candás, es una dirección a seguir para otro viaje: su cocina de producto y su formato de barra han generado bastante conversación gastronómica en la costa central, pero no la incluyo en este recorrido porque supone desviarse hacia el oeste.",
    mealLinks: [
      { label: "Información turística de Villaviciosa", url: "https://www.turismovillaviciosa.es/" },
      { label: "El Portal de Tazones · ubicación y contacto", url: "https://www.google.com/maps/search/?api=1&query=El+Portal+de+Tazones+Villaviciosa" },
      { label: "Navaja Concept · ubicación", url: "https://www.google.com/maps/search/?api=1&query=Navaja+Concept+Cand%C3%A1s" },
    ],
    together: "El mejor plan compartido de esta primera jornada es sencillo: caminar por Tazones sin mirar constantemente el reloj y terminar el día junto al agua. Si coincide con una marea interesante, observad cómo cambia el paisaje de la ría; no hace falta convertirlo en una actividad guiada para que sea especial.",
    overnight: "Noche en el entorno de Villaviciosa o Colunga.",
    practical: "Tazones tiene calles estrechas y pendientes. En momentos de mucha afluencia, el aparcamiento puede llenarse; no entréis con el coche hasta el núcleo si las señales indican lo contrario. Comprobad también las condiciones de acceso y estacionamiento antes de viajar.",
  },
  {
    number: "02",
    region: "Colunga · Lastres · costa jurásica",
    title: "Lastres y una costa que se entiende mejor desde arriba y desde el mar",
    intro: "El domingo avanzamos hacia Colunga y Lastres. El cambio respecto al día anterior es intencionado: dejamos atrás la ría y el paisaje de marisma para acercarnos a un pueblo construido sobre la ladera, con el puerto abajo y el Cantábrico delante. La mañana se puede completar con una visita cultural o con un paseo costero, según vuestros intereses.",
    morning: [
      "Llegad a Lastres a primera hora y recorred el casco histórico a pie. Sus calles empinadas conectan la parte alta con el puerto; el paseo tiene cuestas y escaleras, así que conviene llevar calzado cómodo. No intentéis recorrerlo en coche: aparcad en las zonas habilitadas y disfrutad del descenso caminando.",
      "Subid después hacia el mirador de San Roque. Es uno de los puntos más conocidos para comprender la forma del pueblo y su relación con el mar. Si el día está despejado, la panorámica alcanza buena parte de la costa; con niebla o lluvia pierde parte de su atractivo, por lo que podéis invertir el orden de las visitas.",
      "Si os interesa la paleontología, reservad la visita al Museo del Jurásico de Asturias (MUJA), situado entre Colunga y Lastres. Es una alternativa especialmente buena si llueve o viajáis con interés por la historia natural. Consultad el calendario oficial: en enero permanece cerrado y los horarios cambian según la temporada.",
    ],
    afternoon: [
      "Para una parada gastronómica diferente, Native Bonjour, en Lastres, es uno de los nombres que conviene conocer ahora. Es un bistró-asador con una propuesta centrada en el producto y el fuego, alejada de la fórmula habitual de restaurante marinero. Su presencia entre las aperturas destacadas de TheFork Awards 2026 y las crónicas de foodies locales lo convierten en una recomendación con personalidad. Reservad y comprobad sus días de apertura antes de organizar el domingo alrededor de la comida.",
      "Después de comer, elegid un último paseo en función del tiempo disponible. La playa de La Griega permite acercarse a la costa jurásica y observar, con marea y condiciones adecuadas, algunos rastros fósiles señalizados. No se deben retirar fósiles ni alterar el entorno. Si preferís algo más tranquilo, podéis volver a la zona alta de Lastres y disfrutar de la panorámica antes de emprender el regreso.",
      "Si el MUJA ha sido vuestra visita principal por la mañana, no hace falta añadir otra actividad larga por la tarde. Un paseo breve por la costa y el regreso sin prisas cierran mejor el fin de semana que una última carrera de visitas.",
    ],
    meal: "Native Bonjour es nuestra recomendación gastronómica destacada para esta jornada: una cocina de bistró y asador que trabaja con producto y brasa, en un pueblo donde la oferta más conocida suele girar alrededor del pescado y el marisco. No es una parada improvisada: consultad su web, confirmad el servicio del día y reservad. Si buscáis una comida más tradicional, elegid una casa de comidas o restaurante marinero de Lastres según la carta y la disponibilidad; la guía no pretende presentar una única mesa como válida para todos los presupuestos.",
    mealLinks: [
      { label: "Native Bonjour · web oficial", url: "https://www.nativebonjour.com/es/" },
      { label: "MUJA · horarios y entradas", url: "https://www.museojurasicoasturias.com/es/visita-individual" },
      { label: "Turismo de Colunga", url: "https://www.colunga.es/" },
    ],
    together: "El mirador de San Roque y el paseo por el casco antiguo funcionan especialmente bien en pareja porque permiten recorrer el pueblo a vuestro ritmo y deteneros cuando el paisaje lo pide. Si elegís Native, convertid la comida en el momento central del domingo y no en una pausa rápida entre visitas.",
    overnight: "Regreso a casa o noche adicional si queréis alargar la escapada.",
    practical: "Lastres tiene pendientes pronunciadas y el aparcamiento es limitado en días concurridos. El MUJA cierra en enero y suele cerrar lunes y martes fuera de julio y agosto; revisad siempre su calendario y comprad entradas con antelación si queréis asegurar el acceso.",
  },
];

const stays = [
  {
    area: "BASE RECOMENDADA",
    title: "Villaviciosa y su entorno rural",
    text: "Es la opción más equilibrada si queréis seguir el itinerario tal como está planteado. Permite salir hacia Tazones y Rodiles el sábado y alcanzar Lastres y Colunga el domingo sin cambiar de alojamiento. Buscad una casa rural o un hotel pequeño en las parroquias cercanas si priorizáis tranquilidad; elegid el centro de Villaviciosa si preferís salir a cenar caminando.",
    options: [
      { name: "La Corte de Lugás", detail: "Hotel rural en una casona del siglo XVIII, en un entorno tranquilo a pocos kilómetros de Villaviciosa. Encaja si buscáis que el alojamiento también forme parte de la escapada.", url: "https://www.lacortedelugas.com/" },
      { name: "La Casona de Amandi", detail: "Casa de estilo indiano con jardín y pocas habitaciones, en el entorno de Villaviciosa. Una alternativa de ambiente clásico para quienes prefieren alojarse en una casa con historia.", url: "https://lacasonadeamandi.com/" },
    ],
  },
  {
    area: "SI PREFERÍS DORMIR CERCA DEL MAR",
    title: "Colunga y Lastres",
    text: "Tiene sentido si la prioridad es despertar cerca de la costa oriental y alargar el paseo del domingo. A cambio, el sábado tendréis algo más de carretera para visitar Villaviciosa, Tazones y Rodiles. Comprobad siempre la ubicación exacta del alojamiento: dormir en Lastres y dormir en el concejo de Colunga no es necesariamente lo mismo.",
    options: [
      { name: "Buscar alojamiento en Colunga y Lastres", detail: "Comparad la ubicación real, el aparcamiento y las condiciones de llegada. En pueblos con calles estrechas, estos detalles importan tanto como la habitación.", url: "https://www.turismoasturias.es/organiza-tu-viaje/donde-dormir" },
    ],
  },
];

const faqs = [
  {
    question: "¿Qué hacer en Asturias un fin de semana en pareja?",
    answer: "Para dos días, lo más práctico es elegir una zona y combinar dos o tres experiencias. Esta ruta propone Villaviciosa, Tazones y Rodiles el primer día, y Lastres y Colunga el segundo. Así podéis disfrutar de la costa, la gastronomía y una visita cultural sin cruzar Asturias de un extremo a otro.",
  },
  {
    question: "¿Dónde ir en Asturias en pareja durante dos días?",
    answer: "Si buscáis mar, pueblos y gastronomía, el entorno de Villaviciosa y Colunga es una buena elección. Si preferís montaña y pueblos de interior, podéis plantear otra escapada por Piloña o la comarca del Sueve. Lo importante es no mezclar zonas demasiado alejadas en solo 48 horas.",
  },
  {
    question: "¿Hace falta coche para esta escapada?",
    answer: "Sí, es la opción más cómoda para enlazar Villaviciosa, Tazones, Rodiles, Lastres y el MUJA. Los pueblos se pueden recorrer a pie una vez aparcado, pero el transporte público no ofrece la misma flexibilidad para aprovechar dos días.",
  },
  {
    question: "¿Qué hacer si llueve durante el fin de semana?",
    answer: "Podéis dedicar más tiempo al casco urbano de Villaviciosa, reservar una visita a un llagar cuando haya actividad turística y visitar el MUJA en Colunga. El museo cierra en enero y sus horarios varían por temporada. Para la costa, adaptad el paseo al estado del mar y evitad acantilados y zonas expuestas con temporal.",
  },
  {
    question: "¿Dónde alojarse para un fin de semana en Asturias en pareja?",
    answer: "Para este recorrido, Villaviciosa y sus alrededores ofrecen la base más equilibrada. Colunga o Lastres son mejores si queréis priorizar la costa oriental y no os importa añadir algo de desplazamiento el sábado.",
  },
];

export default function WeekendPage() {
  return (
    <main className="guide-page weekend-page">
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
          <a href="#estaciones">Según la estación</a>
          <a href="#dormir">Dónde dormir</a>
        </nav>
        <span className="header-note">GUÍA DE VIAJE · 48 HORAS</span>
      </header>

      <section className="guide-hero">
        <div className="guide-breadcrumb">
          <Link href="/">Inicio</Link><span>/</span><span>Escapadas por Asturias</span><span>/</span><span>Fin de semana en pareja</span>
        </div>
        <div className="guide-hero-grid">
          <div>
            <p className="guide-kicker">ESCAPADA · COSTA CENTRAL-ORIENTAL</p>
            <h1>Fin de semana en Asturias en pareja: qué hacer en 2 días</h1>
            <p className="guide-deck">
              Una escapada de 48 horas entre Villaviciosa, Tazones, la ría, Rodiles y Lastres.
              Un pueblo marinero, un paisaje protegido, una mesa diferente y tiempo para disfrutar
              del viaje sin intentar recorrer toda Asturias en un fin de semana.
            </p>
            <div className="guide-facts">
              <div><strong>2 días</strong><span>48 horas orientativas</span></div>
              <div><strong>1 base</strong><span>Sin cambiar de alojamiento</span></div>
              <div><strong>En coche</strong><span>Para enlazar las paradas</span></div>
              <div><strong>Centro-oriente</strong><span>Una zona, sin grandes rodeos</span></div>
            </div>
          </div>
          <aside className="guide-summary">
            <p className="guide-summary-label">LA IDEA DE LA ESCAPADA</p>
            <p className="guide-summary-title">Una zona. Dos días. Tiempo para estar.</p>
            <p>La ruta combina paisaje marinero, ría, playa y gastronomía. No hace falta visitar todos los puntos: elegid según el tiempo y reservad con antelación la experiencia o restaurante que queráis convertir en el centro del viaje.</p>
            <a href="#itinerario">Ver el recorrido <span>↓</span></a>
          </aside>
        </div>
      </section>

      <nav className="guide-index" aria-label="Contenido de la guía">
        <span>EN ESTA GUÍA</span>
        <a href="#resumen">La escapada en un vistazo</a>
        <a href="#itinerario">Día a día</a>
        <a href="#estaciones">Según la estación</a>
        <a href="#dormir">Dónde dormir</a>
        <a href="#consejos">Consejos prácticos</a>
        <a href="#alternativas">Si preferís otra zona</a>
      </nav>

      <section className="guide-quickview" id="resumen" aria-labelledby="quickview-title">
        <div className="quickview-heading">
          <span className="guide-section-no">LA ESCAPADA EN UN VISTAZO</span>
          <h2 id="quickview-title">Dos días. Una base. Cinco paradas bien elegidas.</h2>
          <p>La ruta está pensada para llegar el viernes por la tarde y aprovechar el sábado y el domingo. Si solo tenéis dos días completos, podéis empezar directamente por la primera jornada.</p>
        </div>
        <div className="quickview-content">
          <div className="quickview-days">
            <a href="#dia-01"><span>01</span><div><strong>Villaviciosa, Tazones y Rodiles</strong><small>Casco urbano, pueblo marinero y paisaje de ría o playa</small></div><b>↗</b></a>
            <a href="#dia-02"><span>02</span><div><strong>Lastres y Colunga</strong><small>Mirador, costa jurásica y gastronomía contemporánea</small></div><b>↗</b></a>
          </div>
          <aside className="quickview-aside">
            <span className="quickview-aside-label">LO ESENCIAL</span>
            <dl>
              <div><dt>Cómo moverse</dt><dd>En coche</dd></div>
              <div><dt>Dónde dormir</dt><dd>Villaviciosa o alrededores</dd></div>
              <div><dt>Plan principal</dt><dd>Mar, pueblos y gastronomía</dd></div>
              <div><dt>Reserva clave</dt><dd>Restaurante o visita sidrera</dd></div>
            </dl>
            <a href="#consejos">Ver consejos prácticos <span>↓</span></a>
          </aside>
        </div>
      </section>

      <section className="guide-prelude">
        <div className="guide-prelude-heading">
          <span className="guide-section-no">00 / ANTES DE SALIR</span>
          <h2>El secreto de un fin de semana no es meter más lugares. Es elegir bien la zona.</h2>
        </div>
        <div className="guide-prelude-copy">
          <p>Asturias tiene demasiados paisajes distintos como para intentar resumirla en 48 horas. Por eso esta guía se concentra en una franja concreta de la costa: Villaviciosa, Tazones, Rodiles, Colunga y Lastres. Las distancias son asumibles y permiten alternar pueblos, paisaje y una comida especial sin pasar el día conduciendo.</p>
          <p>La propuesta funciona mejor con coche y una noche de alojamiento. Si llegáis el viernes, podéis cenar cerca del hotel y empezar el sábado sin desplazamientos largos. Si solo disponéis del sábado y el domingo, mantened el orden y recortad la parada que menos os interese.</p>
          <div className="guide-route-line">
            <span>VILLAVICIOSA</span><i /><span>TAZONES</span><i /><span>RODILES</span><i /><span>LASTRES</span>
          </div>
        </div>
      </section>

      <section className="guide-itinerary" id="itinerario">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">01 / EL ITINERARIO</span><h2>48 horas para cambiar de paisaje sin cambiar de ritmo.</h2></div>
          <p>El recorrido tiene dos jornadas distintas. El sábado se mueve entre la ría y el mar; el domingo se concentra en Lastres y Colunga. No añadáis paradas por obligación: el tiempo libre también forma parte del viaje.</p>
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
                <div><h4>Por la mañana</h4><ul>{day.morning.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><h4>Por la tarde</h4><ul>{day.afternoon.map((item) => <li key={item}>{item}</li>)}</ul></div>
              </div>
              <div className="guide-recommendation">
                <span className="guide-label">DÓNDE COMER</span>
                <p>{day.meal}</p>
                <div className="guide-text-links">
                  {day.mealLinks.map((link) => <a href={link.url} key={link.label} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}
                </div>
              </div>
              <div className="guide-couple-note">
                <span className="guide-label">EL PLAN PARA DOS</span>
                <p>{day.together}</p>
              </div>
              <div className="guide-practical">
                <strong>Antes de ir</strong><p>{day.practical}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <SeasonalGuide
        eyebrow="02 / UNA ESCAPADA PARA CADA ESTACIÓN"
        title="Dos días. Cuatro versiones de la misma escapada."
        intro="Villaviciosa, Tazones, Rodiles y Lastres siguen estando ahí, pero la experiencia cambia mucho según el mes. Estas son las pequeñas decisiones que pueden transformar el fin de semana sin obligaros a rehacer la ruta."
        seasons={[
          {
            name: "Primavera",
            period: "MARZO · ABRIL · MAYO",
            note: "Pomaradas en flor y paseos junto a la ría",
            title: "Buscad la Asturias que florece.",
            description: "La floración de los manzanos añade un motivo especial para recorrer el entorno rural de Villaviciosa. La ría también merece una parada pausada: es un espacio natural de gran interés durante todo el año.",
            ideas: [
              "Si os apetece una experiencia ligada a la sidra, preguntad por visitas a pomaradas o actividades de temporada en los llagares.",
              "En la ría, elegid un paseo tranquilo y observad el paisaje desde los puntos habilitados, sin salir de los itinerarios señalizados."
            ],
            adjustment: "Mantened Tazones y Lastres, pero reservad un rato adicional para el entorno rural de Villaviciosa. La floración depende de la meteorología y no se puede garantizar en una fecha concreta.",
            links: [
              { label: "La sidra y la floración del manzano", url: "https://www.turismoasturias.es/gastronomia/sidra" },
              { label: "Reserva Natural de la Ría de Villaviciosa", url: "https://www.turismoasturias.es/descubre/naturaleza/espacios-protegidos/ria-de-villaviciosa" }
            ]
          },
          {
            name: "Verano",
            period: "JUNIO · JULIO · AGOSTO",
            note: "Rodiles, mar y pueblos con más ambiente",
            title: "La playa puede ser el plan, no una parada más.",
            description: "Con más horas de luz, Rodiles gana protagonismo y Tazones y Lastres invitan a alargar el paseo y la comida. También es cuando más se nota la afluencia, especialmente en los accesos y aparcamientos de la costa.",
            ideas: [
              "Elegid entre dedicar más tiempo a Rodiles o explorar la ría: intentar hacer ambas cosas con calma puede alargar demasiado la jornada.",
              "Visitad Tazones y Lastres temprano o al final de la tarde, y reservad la comida si tenéis un restaurante concreto en mente."
            ],
            adjustment: "Empezad temprano, dejad Rodiles para la mañana o la tarde y evitad encadenar demasiadas paradas en las horas centrales. Comprobad el estado del mar y las condiciones de baño.",
            links: [
              { label: "Información turística de la ría y Rodiles", url: "https://www.turismoasturias.es/descubre/naturaleza/espacios-protegidos/ria-de-villaviciosa" }
            ]
          },
          {
            name: "Otoño",
            period: "SEPTIEMBRE · OCTUBRE · NOVIEMBRE",
            note: "Recogida de manzana y aves migratorias",
            title: "La ría y la manzana cuentan otra historia.",
            description: "En otoño, la recogida de manzana conecta el paisaje de Villaviciosa con la cultura sidrera. Además, la ría recibe aves en paso migratorio y se convierte en un lugar especialmente interesante para observar la fauna.",
            ideas: [
              "Preguntad por experiencias de recogida o mayanza de manzana: dependen de la campaña y de la programación de cada llagar.",
              "Acercaos a los puntos de observación de la ría con prismáticos si tenéis, respetando siempre las zonas protegidas y la tranquilidad de las aves."
            ],
            adjustment: "Dedicad más tiempo a Villaviciosa y su ría el primer día. Si el cielo está cubierto, no descartéis la observación de aves: lo importante es escoger un punto seguro y adecuado.",
            links: [
              { label: "La sidra y la recogida de manzana", url: "https://www.turismoasturias.es/gastronomia/sidra" },
              { label: "Aves en la Ría de Villaviciosa", url: "https://www.turismoasturias.es/descubre/naturaleza/observacion-de-flora-y-fauna/viendo-aves-en-asturias" }
            ]
          },
          {
            name: "Invierno",
            period: "DICIEMBRE · ENERO · FEBRERO",
            note: "Ría, gastronomía y un plan a cubierto",
            title: "Cambiad la playa por una escapada más pausada.",
            description: "La costa sigue teniendo atractivo, pero los días cortos y el estado del mar aconsejan no convertir los paseos expuestos en una obligación. La ría es especialmente interesante para la invernada de aves acuáticas.",
            ideas: [
              "Reservad tiempo para observar la ría desde los lugares habilitados y completad el día con una comida larga en Villaviciosa o Lastres.",
              "El MUJA, en Colunga, puede ser el plan cultural a cubierto: cierra durante enero y tiene calendario reducido en febrero, noviembre y diciembre."
            ],
            adjustment: "Mantened Tazones y Lastres si el tiempo permite pasear con seguridad, pero dejad Rodiles como una parada opcional. Si viajáis en enero, no contéis con el MUJA como alternativa: permanece cerrado todo el mes.",
            links: [
              { label: "Aves invernantes en la ría", url: "https://www.turismoasturias.es/descubre/naturaleza/observacion-de-flora-y-fauna/viendo-aves-en-asturias" },
              { label: "Horarios oficiales del MUJA", url: "https://www.museojurasicoasturias.com/es/horarios" }
            ]
          }
        ]}
      />

      <section className="guide-stays" id="dormir">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">02 / DÓNDE DORMIR</span><h2>Una buena base os ahorra tiempo y os deja disfrutar de la noche.</h2></div>
          <p>Para este recorrido no hace falta cambiar de alojamiento. La mejor elección depende de si preferís salir a cenar caminando o despertar en una casa rural. Reservad con cancelación y comprobad la ubicación exacta.</p>
        </div>
        {stays.map((base) => (
          <div className="guide-base" key={base.area}>
            <div className="guide-base-heading"><span>{base.area}</span><h3>{base.title}</h3><p>{base.text}</p></div>
            <div className="guide-stay-list">
              {base.options.map((option, index) => (
                <article className="guide-stay" key={option.name}>
                  <span className="guide-stay-number">0{index + 1}</span>
                  <div><h4>{option.name}</h4><p>{option.detail}</p></div>
                  <a href={option.url} target="_blank" rel="noopener noreferrer">Consultar ↗</a>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="guide-extras" id="alternativas">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">03 / SI EL TIEMPO CAMBIA O BUSCÁIS OTRO PLAN</span><h2>Una escapada no tiene por qué salir igual todos los fines de semana.</h2></div>
          <p>Estas alternativas permiten ajustar el recorrido a la meteorología, a vuestros intereses o a la época del año sin convertir la guía en un listado de destinos alejados.</p>
        </div>
        <div className="guide-extra-list">
          <article><span>01 · DÍA DE LLUVIA</span><h3>El Museo del Jurásico de Asturias</h3><p>El MUJA, en Colunga, ofrece una visita cultural que encaja con el segundo día y permite sustituir parte del paseo costero si llueve. En enero permanece cerrado; el resto del año cambia horarios según temporada y días de la semana.</p><a href="https://www.museojurasicoasturias.com/es/visita-individual" target="_blank" rel="noopener noreferrer">Consultar horarios y entradas ↗</a></article>
          <article><span>02 · CULTURA SIDRERA</span><h3>Una visita a un llagar</h3><p>Si os apetece conocer cómo se elabora la sidra, Llagar Castañón ofrece una visita de unos 45 minutos y otra experiencia con aperitivo de alrededor de 75 minutos. Requieren reserva; la actividad turística cierra desde después del puente de diciembre hasta después de Reyes, y los horarios varían según la época.</p><a href="https://sidracastanon.com/visitas-guiadas-llagar-sidra-asturias/" target="_blank" rel="noopener noreferrer">Consultar experiencias y calendario ↗</a></article>
          <article><span>03 · UNA MIRADA MÁS RURAL</span><h3>Piloña y el paisaje del asturcón</h3><p>Si ya conocéis la costa o preferís el interior, Piloña ofrece una escapada diferente: el nuevo Centro de Interpretación del Caballo Asturcón y la senda peatonal de 6,1 kilómetros entre Infiesto y Espinaréu permiten acercarse a la cultura rural y al paisaje del concejo. Es una alternativa para otro fin de semana, no una parada que añadir a esta ruta.</p><a href="https://www.ayto-pilona.es/" target="_blank" rel="noopener noreferrer">Ayuntamiento de Piloña · información local ↗</a></article>
          <article><span>04 · OTRA PARADA GASTRONÓMICA</span><h3>Navaja Concept, en Candás</h3><p>Una propuesta de cocina de producto en formato de barra y mesas, con una mirada contemporánea a la despensa local y guiños a otras cocinas. Su presencia en medios gastronómicos en 2026 la convierte en una dirección a seguir, aunque geográficamente encaja mejor en una escapada por la costa central que en este recorrido.</p><a href="https://www.google.com/maps/search/?api=1&query=Navaja+Concept+Cand%C3%A1s" target="_blank" rel="noopener noreferrer">Ver ubicación ↗</a></article>
        </div>
      </section>

      <section className="guide-advice" id="consejos">
        <div className="guide-section-heading">
          <div><span className="guide-section-no">04 / ORGANIZACIÓN PRÁCTICA</span><h2>Cuatro decisiones que hacen que el fin de semana funcione.</h2></div>
          <p>Una escapada corta se disfruta mucho más cuando las reservas, los desplazamientos y las expectativas están bien ajustados.</p>
        </div>
        <div className="guide-advice-grid">
          <article><h3>¿Dónde conviene dormir?</h3><p>Villaviciosa y su entorno son la base más equilibrada para seguir el recorrido completo. Si preferís dar prioridad a Lastres y Colunga, podéis dormir allí, asumiendo algo más de carretera el sábado.</p></article>
          <article><h3>¿Hace falta coche?</h3><p>Es muy recomendable. Las paradas están relativamente próximas, pero no existe una conexión pública que permita enlazarlas con la misma flexibilidad en solo dos días. Una vez en cada pueblo, lo mejor es caminar.</p></article>
          <article><h3>¿Qué reservar antes?</h3><p>Reservad primero el alojamiento y la comida que más os interese. Si queréis visitar un llagar o el MUJA, consultad el calendario oficial antes de fijar el resto del horario. No deis por hecho que todas las actividades abren todos los fines de semana.</p></article>
          <article><h3>¿Y si hace mal tiempo?</h3><p>El MUJA es una buena alternativa cultural, siempre que esté abierto. La ría puede seguir siendo interesante con cielo cubierto, pero evitad acantilados, espigones y zonas expuestas con temporal. Una playa no tiene que convertirse en una visita obligatoria.</p></article>
        </div>
        <div className="guide-warning">
          <strong>Una nota sobre la costa</strong>
          <p>El estado del mar, las mareas y la meteorología cambian la experiencia. No os acerquéis al borde de acantilados ni a zonas batidas por el oleaje para conseguir una fotografía. Respetad los accesos, la señalización y los espacios protegidos de la ría y las dunas.</p>
        </div>
      </section>


      <section className="guide-decision">
        <div><span className="guide-section-no">UNA DECISIÓN ANTES DE RESERVAR</span><h2>En 48 horas, una buena reserva vale más que tres paradas extra.</h2></div>
        <div className="guide-decision-steps">
          <article><span>01</span><div><h3>Elegid dónde queréis comer.</h3><p>Si El Portal de Tazones o Native Bonjour son parte importante de la escapada, consultad primero sus horarios y disponibilidad y organizad el recorrido alrededor de la reserva.</p></div></article>
          <article><span>02</span><div><h3>Comprobad qué abre ese día.</h3><p>El MUJA y las visitas a llagares tienen calendarios propios. No deis por hecho que estarán disponibles cualquier día del fin de semana o en cualquier época del año.</p></div></article>
          <article><span>03</span><div><h3>Dejad una parada como opción, no como obligación.</h3><p>La ría, Rodiles y los pueblos costeros se disfrutan más cuando podéis ajustar el plan a la marea, el viento y el tiempo que os apetezca pasar en cada sitio.</p></div></article>
        </div>
      </section>

      <section className="guide-faq">
        <span className="guide-section-no">05 / DUDAS FRECUENTES</span>
        <h2>Antes de organizar un fin de semana en Asturias en pareja</h2>
        {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>

      <section className="weekend-related">
        <span className="guide-section-no">SEGUIR EXPLORANDO</span>
        <h2>¿Tenéis algún día más?</h2>
        <p>Si podéis alargar la escapada, nuestra ruta de cuatro días continúa hacia Oviedo, Gijón, Ribadesella y los Picos de Europa. Es una propuesta distinta, no una ampliación obligatoria de este fin de semana.</p>
        <Link href="/4-dias-en-asturias-en-pareja/">Descubrir Asturias en pareja en 4 días <span>↗</span></Link>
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
        <p>ASTURIAS EN PAREJA · GUÍA DE ESCAPADA</p>
        <h2>Dos días bien elegidos pueden dejar ganas de volver.</h2>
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
