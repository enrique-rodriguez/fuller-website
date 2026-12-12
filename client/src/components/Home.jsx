import { Link } from '../router.jsx';
import { Btn, Photos, STORE_PHOTOS } from './ui.jsx';

const STEPS = [
  ['01', 'Reach out', 'A homeowner contacts us about needed health and safety repairs.'],
  ['02', 'Repair together', 'Volunteers work alongside the homeowner (if possible) to get the job done.'],
  ['03', 'Repay, no interest', 'Costs are repaid over time, on terms the homeowner can afford.'],
  ['04', 'Give back', 'Payments stay in the community to help the next family.'],
];

export default function Home({ sections: s }) {
  const { mission, greaterBlessing: gb, reuseStore: rs, getInvolved: gi } = s;
  return (
    <>
      <section className="hero">
        <img className="hero-img" src={mission.image.src} alt={mission.image.alt} fetchPriority="high" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-inner container">
          <p className="eyebrow">{mission.eyebrow}</p>
          <h1 className="hero-title">{mission.title}</h1>
          <p className="hero-lead">{mission.paragraphs[0]}</p>
          <div className="hero-actions">
            <Btn to="/about">Learn more</Btn>
            <Btn to="/contact" kind="ghost-light">Contact us</Btn>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-head">
            <h2 className="mega">Greater Blessings Program</h2>
            <p className="subtitle">{gb.title}</p>
          </header>
          <div className="split split--text">
            <div className="prose">{gb.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <Link to="/greater-blessings" className="text-link">Read the full program overview <span aria-hidden="true">→</span></Link>
            </div>
            <div className="prose">
              <p><strong>Supplies are sometimes donated.</strong> Local businesses and neighbors often give materials for a project. Have supplies to share?</p>
              <div className="btn-row"><Btn to="/pickup" kind="ghost">Offer supplies</Btn><Btn to="/apply" kind="ghost">Apply for help</Btn></div>
            </div>
          </div>
          <ul className="stats">{gb.highlights.map((h) => <li key={h.label} className="stat"><strong>{h.label}</strong><span>{h.text}</span></li>)}</ul>
          <ol className="steps">{STEPS.map(([n, t, x]) => <li key={n} className="step"><span className="step-n">{n}</span><h3>{t}</h3><p>{x}</p></li>)}</ol>
          <div className="band">
            <div><h3>Want to help build?</h3><p>Sign up and we’ll let you know about the next repair day.</p></div>
            <Btn to="/volunteer" kind="accent">Volunteer sign-up</Btn>
          </div>
        </div>
      </section>

      <section className="section section--tan">
        <div className="container split">
          <figure className="framed framed--tall">
            <img src="/images/reuse-store-rainbow.jpg" alt="The Fuller Center ReUse Store under a rainbow"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = rs.image.src; }} loading="lazy" />
          </figure>
          <div>
            <h2 className="mega">The ReUse Store</h2>
            <p className="subtitle">{rs.title}</p>
            <p className="treasure">Find your treasure</p>
            <div className="prose">{rs.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <Btn to="/reuse-store">See current inventory</Btn>
          </div>
        </div>
        <div className="container"><Photos album="reuse" fallback={STORE_PHOTOS} limit={6} /></div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-head section-head--center">
            <h2 className="mega">How to Get Involved</h2>
            <p className="subtitle">{gi.title}</p>
            <p className="lead">{gi.paragraphs[0]}</p>
          </header>
          <ul className="cards">
            {gi.highlights.map((h, i) => {
              const to = ['/volunteer', '/donate', '/apply'][i];
              return (
                <li key={h.label} className="card"><span className="card-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{h.label}</h3><p>{h.text}</p>
                  <Link to={to} className="text-link">Get in touch <span aria-hidden="true">→</span></Link></li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
