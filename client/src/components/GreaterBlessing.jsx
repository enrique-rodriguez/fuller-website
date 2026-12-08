const STEPS = [
  { n: '01', title: 'Reach out', text: 'A homeowner contacts us about needed health and safety repairs.' },
  { n: '02', title: 'Repair together', text: 'Volunteers work alongside the homeowner to get the job done.' },
  { n: '03', title: 'Repay, no interest', text: 'Costs are repaid over time, on terms the homeowner can afford.' },
  { n: '04', title: 'Give back', text: 'Payments stay in the community to help the next family.' },
];

export default function GreaterBlessing({ section }) {
  if (!section) return null;
  const { eyebrow, title, paragraphs, highlights, link } = section;

  return (
    <section id="greater-blessing" className="section section--raised">
      <div className="container">
        <div className="split split--text">
          <header className="section-head reveal">
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
          </header>
          <div className="prose reveal">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {link && (
              <a className="text-link" href={link.href} target="_blank" rel="noreferrer">
                {link.label} <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>

        {highlights?.length > 0 && (
          <ul className="stats">
            {highlights.map((h, i) => (
              <li key={h.label} className="stat reveal" style={{ '--d': `${i * 100}ms` }}>
                <strong>{h.label}</strong>
                <span>{h.text}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="process">
          <p className="eyebrow reveal">How it works</p>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.n} className="step reveal" style={{ '--d': `${i * 100}ms` }}>
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
