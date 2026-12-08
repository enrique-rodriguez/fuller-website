export default function Hero({ section }) {
  if (!section) return null;
  const { eyebrow, title, paragraphs, image } = section;

  return (
    <section id="mission" className="hero">
      {image && (
        <img className="hero-img" src={image.src} alt={image.alt} fetchPriority="high" />
      )}
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner container">
        <p className="eyebrow hero-anim" style={{ '--d': '0ms' }}>{eyebrow}</p>
        <h1 className="hero-title hero-anim" style={{ '--d': '120ms' }}>{title}</h1>
        {paragraphs.map((p) => (
          <p key={p} className="hero-lead hero-anim" style={{ '--d': '240ms' }}>
            {p}
          </p>
        ))}
        <div className="hero-actions hero-anim" style={{ '--d': '360ms' }}>
          <a className="btn btn-primary" href="#greater-blessing">Greater Blessings Program</a>
          <a className="btn btn-ghost" href="#contact">Contact us</a>
        </div>
      </div>
      <a className="scroll-cue" href="#greater-blessing" aria-label="Scroll to the Greater Blessings Program">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
