type Season = {
  name: string;
  period: string;
  note: string;
  title: string;
  description: string;
  ideas: string[];
  adjustment: string;
  links?: { label: string; url: string }[];
};

type SeasonalGuideProps = {
  eyebrow: string;
  title: string;
  intro: string;
  seasons: Season[];
};

export default function SeasonalGuide({
  eyebrow,
  title,
  intro,
  seasons,
}: SeasonalGuideProps) {
  return (
    <section className="seasonal-guide" id="estaciones" aria-labelledby="seasonal-title">
      <div className="seasonal-heading">
        <div>
          <span className="guide-section-no">{eyebrow}</span>
          <h2 id="seasonal-title">{title}</h2>
        </div>
        <p>{intro}</p>
      </div>
      <div className="seasonal-grid">
        {seasons.map((season, index) => (
          <details className={`seasonal-card seasonal-card-${index + 1}`} key={season.name}>
            <summary>
              <span className="seasonal-number">0{index + 1}</span>
              <span className="seasonal-summary-copy">
                <span className="seasonal-period">{season.period}</span>
                <strong>{season.name}</strong>
                <span className="seasonal-note">{season.note}</span>
              </span>
              <span className="seasonal-toggle" aria-hidden="true">+</span>
            </summary>
            <div className="seasonal-content">
              <h3>{season.title}</h3>
              <p>{season.description}</p>
              <ul>
                {season.ideas.map((idea) => <li key={idea}>{idea}</li>)}
              </ul>
              <div className="seasonal-adjustment">
                <strong>Cómo adaptar la ruta</strong>
                <p>{season.adjustment}</p>
              </div>
              {season.links && (
                <div className="seasonal-links">
                  {season.links.map((link) => (
                    <a href={link.url} key={link.label} target="_blank" rel="noopener noreferrer">
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
      <p className="seasonal-footnote">
        Las actividades, horarios y accesos pueden cambiar cada temporada. Confirmad las condiciones
        con los organizadores y fuentes oficiales antes de cerrar el plan.
      </p>
    </section>
  );
}
