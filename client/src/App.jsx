import { useContent } from './api.js';
import { useReveal } from './useReveal.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import GreaterBlessing from './components/GreaterBlessing.jsx';
import ReuseStore from './components/ReuseStore.jsx';
import GetInvolved from './components/GetInvolved.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const { sections, error } = useContent();
  useReveal([sections]);

  if (error) {
    return (
      <div className="state-screen">
        <img src="/images/logo.jpg" alt="The Fuller Center for Housing" width="120" height="120" />
        <p>We couldn’t load the site right now. Please refresh in a moment.</p>
      </div>
    );
  }

  if (!sections) {
    return (
      <div className="state-screen" aria-busy="true">
        <span className="loader" aria-label="Loading" />
      </div>
    );
  }

  return (
    <>
      <Header />
      <main>
        <Hero section={sections.mission} />
        <GreaterBlessing section={sections.greaterBlessing} />
        <ReuseStore section={sections.reuseStore} />
        <GetInvolved section={sections.getInvolved} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
