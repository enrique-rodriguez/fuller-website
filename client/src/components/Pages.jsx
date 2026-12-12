
import { Btn, PageHead, Photos, STORE_PHOTOS } from './ui.jsx';
import { CONFIG } from '../config.js';

const Hours = () => (
  <dl className="hours">{CONFIG.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h || <em className="todo">add hours</em>}</dd></div>)}</dl>
);
const Visit = ({ map }) => (
  <div className="visit">
    <address>
      {CONFIG.address[0] || <em className="todo">add street address</em>}<br />{CONFIG.address[1]}<br />
      {CONFIG.phone ? <a href={`tel:${CONFIG.phone}`}>{CONFIG.phone}</a> : <em className="todo">add phone</em>}
    </address>
    <Hours />
    {map && (CONFIG.mapsEmbed
      ? <iframe className="map" title="Map to The Fuller Center ReUse Store" src={CONFIG.mapsEmbed} loading="lazy" />
      : <div className="map map--empty">Map goes here (add <code>mapsEmbed</code> in config.js)</div>)}
  </div>
);

export function About({ sections }) {
  return (
    <>
      <PageHead kicker="About Us" title="Who we are">{sections.mission.paragraphs[0]}</PageHead>
      <section className="section"><div className="container split split--text">
        <div><h2>Our history</h2></div>
        <div className="prose">
          <p>The Fuller Center for Housing is a Christian housing ministry founded in 2005 by Millard and Linda Fuller, who also started Habitat for Humanity. Its work is carried out by local “covenant partners” like ours.</p>
          <p><em className="todo">Add the story of the Gladwin-Ogemaw chapter here: when it started, who started it, and the first projects.</em></p>
          <a className="text-link" href={CONFIG.nationalUrl + '/history/'} target="_blank" rel="noreferrer">Read the national history →</a>
        </div>
      </div></section>
      <section className="section section--tan"><div className="container">
        <h2>By the numbers</h2>
        <ul className="stats">
          {sections.greaterBlessing.highlights.map((h) => <li key={h.label} className="stat"><strong>{h.label}</strong><span>{h.text}</span></li>)}
          <li className="stat"><strong><em className="todo">00</em></strong><span>homes repaired (add your number)</span></li>
        </ul>
      </div></section>
      <section className="section"><div className="container">
        <h2>Meet our team</h2>
        <ul className="cards">{[1, 2, 3].map((n) => (
          <li key={n} className="card"><div className="avatar" aria-hidden="true" /><h3><em className="todo">Name</em></h3><p><em className="todo">Role and a sentence or two about them.</em></p></li>
        ))}</ul>
      </div></section>
    </>
  );
}

export function GreaterBlessings({ sections }) {
  const gb = sections.greaterBlessing;
  return (
    <>
      <PageHead kicker="Program" title="Greater Blessings Program">{gb.title}</PageHead>
      <section className="section"><div className="container split split--text">
        <div className="prose">{gb.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <a className="text-link" href={CONFIG.overviewUrl} target="_blank" rel="noreferrer">National program overview →</a></div>
        <aside className="panel">
          <h3>Need repairs?</h3><p>Homeowners can apply for help with health and safety repairs.</p>
          <div className="btn-row"><Btn to="/apply">Apply for help</Btn><Btn href={CONFIG.paypal} kind="accent">Donate with PayPal</Btn></div>
        </aside>
      </div></section>
      <section className="section section--tan"><div className="container">
        <h2>Recent projects</h2>
        <Photos album="projects" fallback={[{ src: '/images/volunteers-build.jpg', alt: 'Volunteers in hard hats building a wooden frame together' }]} />
        <p className="muted">Photos update automatically from our project album.</p>
      </div></section>
    </>
  );
}

export function ReuseStore({ sections }) {
  const rs = sections.reuseStore;
  return (
    <>
      <PageHead kicker="The ReUse Store" title="Find your treasure">{rs.paragraphs[0]}</PageHead>
      <section className="section"><div className="container split">
        <div className="prose"><p>{rs.paragraphs[1]}</p>
          <div className="btn-row"><Btn to="/volunteer">Volunteer</Btn><Btn to="/donate" kind="ghost">Donate</Btn><Btn to="/pickup" kind="ghost">Request a pickup</Btn></div>
          <div className="btn-row">{CONFIG.facebook && <Btn href={CONFIG.facebook} kind="ghost">Our Facebook</Btn>}<Btn href={CONFIG.marketplace} kind="ghost">Shop our Marketplace</Btn></div>
        </div>
        <Visit map />
      </div></section>
      <section id="inventory" className="section section--tan"><div className="container">
        <h2>Current inventory</h2>
        <Photos album="reuse" fallback={STORE_PHOTOS} />
      </div></section>
    </>
  );
}

export function GetInvolved({ sections }) {
  const [v, d, a] = sections.getInvolved.highlights;
  return (
    <>
      <PageHead kicker="Get Involved" title="How to Get Involved">{sections.getInvolved.paragraphs[0]}</PageHead>
      <section className="section"><div className="container">
        <div className="split involve"><img src="/images/volunteers-build.jpg" alt="Volunteers building a frame" loading="lazy" />
          <div><h2>{v.label}</h2><p>{v.text}</p><Btn to="/volunteer">Sign up to volunteer</Btn></div></div>
        <div className="split involve"><div><h2>{d.label}</h2><p>{d.text}</p>
          <div className="btn-row"><Btn href={CONFIG.paypal}>Give with PayPal</Btn><Btn to="/pickup" kind="ghost">Request item pickup</Btn></div></div>
          <img src="/images/reuse-store-furniture.jpg" alt="Donated furniture on display" loading="lazy" /></div>
        <div className="split involve"><img src="/images/store-exterior.jpg" alt="The ReUse Store entrance" loading="lazy" />
          <div><h2>Get help</h2><p>{a.text}</p><Btn to="/apply">Greater Blessings application</Btn></div></div>
      </div></section>
    </>
  );
}

export function Donate() {
  return (
    <>
      <PageHead kicker="Donate" title="Give where it stays local">Your gift keeps neighbors safe in the homes they love. Give money, or give things.</PageHead>
      <section className="section"><div className="container cards">
        <div className="card"><h3>Give money</h3><p>Support Greater Blessings repairs and the ReUse Store.</p><Btn href={CONFIG.paypal}>Donate with PayPal</Btn></div>
        <div className="card"><h3>Give things</h3><p>Furniture and household items for the ReUse Store. We can arrange a pickup.</p><Btn to="/pickup">Request a pickup</Btn></div>
        <div className="card"><h3>Give supplies</h3><p>Building materials help us finish repairs for homeowners.</p><Btn to="/pickup" kind="ghost">Offer supplies</Btn></div>
      </div></section>
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageHead kicker="Contact Us" title="Let’s talk about your home." />
      <section className="section"><div className="container split">
        <Visit map />
        <ContactForm />
      </div></section>
    </>
  );
}
import ContactForm from './Forms.jsx';
