export default function Globebug({ resumeData }) {
  const { globebug } = resumeData;
  if (!globebug) return null;

  return (
    <section id="globebug">
      <div className="row">
        <div className="three columns header-col">
          <h1>
            <span>{globebug.name}</span>
          </h1>
        </div>

        <div className="nine columns main-col">
          <div className="globebug-header">
            <h2>{globebug.tagline}</h2>
            <p className="globebug-role">{globebug.role}</p>
          </div>

          <p className="globebug-summary">{globebug.summary}</p>

          <div className="globebug-pillars">
            {globebug.highlights?.map((item) => (
              <div className="globebug-pillar" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <ul className="skill-tags globebug-stack">
            {globebug.stack?.map((tech) => (
              <li key={tech} className="skill-tag">
                {tech}
              </li>
            ))}
          </ul>

          <div className="globebug-cta">
            <a
              className="button"
              href={globebug.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit globebug.com &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
