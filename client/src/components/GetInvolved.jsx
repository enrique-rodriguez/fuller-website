export default function GetInvolved({ section }) {
  if (!section) return null;
  const { eyebrow, title, paragraphs, highlights } = section;

  return (
    <section id="get-involved" className="section section--sunken">
      <div className="container">
        <header className="section-head section-head--center reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {paragraphs.map((p) => (
            <p key={p} className="lead">{p}</p>
          ))}
        </header>

        <ul className="cards">
          {highlights.map((h, i) => (
            <li key={h.label} className="card reveal" style={{ '--d': `${i * 100}ms` }}>
              <span className="card-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{h.label}</h3>
              <p>{h.text}</p>
              <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">→</span></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
