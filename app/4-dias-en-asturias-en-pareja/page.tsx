import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Qué ver en Asturias en 4 días: ruta en pareja",
  description: "Organizad una ruta de 4 días por Asturias en pareja: Oviedo, Gijón, la costa oriental y los paisajes de los Picos de Europa, con consejos para elegir dónde dormir.",
  alternates: { canonical: "/4-dias-en-asturias-en-pareja/" },
};

const days = [
  { day: "DÍA 01", place: "Oviedo", title: "Empezad por una ciudad que invita a pasear", text: "Reservad el primer día para conocer Oviedo sin demasiadas obligaciones: el casco histórico, sus plazas y el entorno de la catedral. Si os apetece completar la visita, podéis acercaros al prerrománico del Naranco. Es un comienzo cómodo para aterrizar y disfrutar de la ciudad a pie.", note: "Noche recomendada · Oviedo" },
  { day: "DÍA 02", place: "Gijón y el litoral central", title: "Una jornada entre ciudad y mar", text: "Continuad hacia Gijón para recorrer Cimavilla, acercaros a la playa de San Lorenzo y disfrutar del ambiente junto al mar. Si preferís dedicar más tiempo a los paisajes abiertos, podéis sustituir parte de la visita urbana por una parada en el entorno del cabo Peñas. Elegid una alternativa: intentar abarcarlo todo puede convertir el día en una sucesión de desplazamientos.", note: "Segunda noche · Oviedo o alrededores" },
  { day: "DÍA 03", place: "Ribadesella y Llanes", title: "La costa oriental, sin recorrerla a toda prisa", text: "Cambiad de base hacia el oriente y dedicad el día a descubrir alguno de sus pueblos y paisajes costeros. Ribadesella permite combinar paseo, casco urbano y desembocadura; Llanes ofrece un conjunto histórico muy agradable y acceso a diferentes tramos de costa. No hace falta visitar cada playa: escoged una o dos paradas y dejad margen para caminar.", note: "Noche recomendada · Ribadesella o Llanes" },
  { day: "DÍA 04", place: "Cangas de Onís y Covadonga", title: "Del paisaje de montaña al final del viaje", text: "Terminad con una jornada de interior. Cangas de Onís es una buena puerta de entrada al oriente asturiano y al entorno de Covadonga. Según la época del año y las condiciones de acceso, podéis plantearos subir a los Lagos; comprobad siempre las restricciones y el transporte vigentes antes de salir. Si preferís un día más tranquilo, quedaos en Cangas y el entorno del Santuario.", note: "Fin de la ruta · regreso desde el oriente" },
];

export default function FourDaysPage() {
  return (
    <main className="article-page">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Asturias en pareja, inicio"><span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span><span className="wordmark-sub">en pareja</span></Link>
        <nav className="main-nav" aria-label="Navegación principal"><Link href="/">Inicio</Link><a href="#ruta">La ruta</a><a href="#organizar">Organizar el viaje</a></nav>
        <span className="header-note">GUÍA DE VIAJE · 4 DÍAS</span>
      </header>
      <section className="article-hero">
        <div className="article-breadcrumb"><Link href="/">Inicio</Link><span>/</span><span>Itinerarios</span><span>/</span><span>4 días en Asturias</span></div>
        <p className="eyebrow"><span className="eyebrow-mark" /> ITINERARIO · ASTURIAS EN PAREJA</p>
        <h1>Qué ver en Asturias en 4 días: <em>una ruta para disfrutar en pareja</em></h1>
        <p className="article-lead">Cuatro días dan para descubrir algunos de los contrastes más especiales de Asturias. La clave está en ordenar bien el recorrido, elegir dos zonas donde dormir y no intentar llegar a todas partes.</p>
        <div className="article-meta"><span>4 DÍAS</span><span>2 BASES RECOMENDADAS</span><span>CIUDAD · COSTA · MONTAÑA</span></div>
        <div className="article-art" aria-hidden="true"><div className="article-art-sun" /><div className="article-art-hill one" /><div className="article-art-hill two" /><div className="article-art-hill three" /><span>DEL CENTRO AL ORIENTE</span></div>
      </section>
      <section className="article-intro" id="ruta">
        <div><span className="article-section-number">01 / EL RECORRIDO</span><h2>Una primera ruta para conocer <em>varios paisajes asturianos</em>.</h2></div>
        <div><p>Esta propuesta combina Oviedo y Gijón con una aproximación a la costa oriental y al entorno de los Picos de Europa. Está pensada para quienes viajan en coche y quieren conocer lugares diferentes sin cambiar de alojamiento cada noche.</p><p>El recorrido es orientativo: ajustad las paradas al tiempo disponible, la meteorología y vuestro punto de llegada. Si preferís un viaje más pausado, es mejor quitar una visita que pasar el día mirando el reloj.</p></div>
      </section>
      <section className="day-list">
        {days.map((item, index) => (
          <article className="day-row" key={item.day}>
            <div className="day-marker"><span>{item.day}</span><b>0{index + 1}</b></div>
            <div className="day-copy"><p className="mini-kicker">{item.place}</p><h2>{item.title}</h2><p>{item.text}</p><span className="day-note">{item.note}</span></div>
            <div className="day-decoration" aria-hidden="true"><span>0{index + 1}</span><i /></div>
          </article>
        ))}
      </section>
      <section className="planning-section" id="organizar">
        <p className="mini-kicker">02 / ANTES DE SALIR</p><h2>Dónde dormir para aprovechar <em>los cuatro días</em></h2>
        <div className="planning-grid">
          <article><span>BASE 01 · NOCHES 1 Y 2</span><h3>Oviedo y el centro de Asturias</h3><p>Una base práctica para las primeras jornadas, especialmente si queréis combinar Oviedo con Gijón y el litoral central. Os permite evitar hacer y deshacer maletas cada día.</p></article>
          <article><span>BASE 02 · NOCHES 3 Y 4</span><h3>Ribadesella, Llanes o alrededores</h3><p>Trasladaos al oriente para dedicar más tiempo a la costa y al entorno de Cangas de Onís y Covadonga. Elegid el alojamiento según el equilibrio que busquéis entre mar, montaña y servicios.</p></article>
        </div>
        <div className="planning-tip"><b>Un consejo importante</b><p>En temporada alta, revisad con antelación las condiciones de acceso a los Lagos de Covadonga y las opciones de transporte. La regulación puede variar según las fechas.</p></div>
      </section>
      <section className="article-end"><span className="mini-kicker">SEGUID PREPARANDO EL VIAJE</span><h2>Asturias no se acaba en cuatro días. <em>Y esa es parte de su encanto.</em></h2><Link className="button-primary" href="/">Volver a la guía <span>↗</span></Link></section>
      <footer className="site-footer"><Link className="wordmark footer-wordmark" href="/"><span className="wordmark-main">asturias<span className="wordmark-dot">.</span></span><span className="wordmark-sub">en pareja</span></Link><p>Una guía para descubrir Asturias juntos.</p><div className="footer-links"><Link href="/">Inicio</Link><a href="#ruta">Volver arriba ↑</a></div><span className="footer-small">© {new Date().getFullYear()} Asturias en pareja</span></footer>
    </main>
  );
}
