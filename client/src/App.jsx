import { useContent } from './api.js';
import { useRoute } from './router.jsx';
import { Header, Footer } from './components/Layout.jsx';
import Home from './components/Home.jsx';
import { About, GreaterBlessings, ReuseStore, GetInvolved, Donate, Contact } from './components/Pages.jsx';
import { FormPage } from './components/Forms.jsx';

export default function App() {
  const { sections, error } = useContent();
  const route = useRoute();

  if (error) return <div className="state-screen"><img src="/images/logo.jpg" alt="The Fuller Center for Housing" width="120" height="120" /><p>We couldn’t load the site right now. Please refresh in a moment.</p></div>;
  if (!sections) return <div className="state-screen" aria-busy="true"><span className="loader" aria-label="Loading" /></div>;

  const pages = {
    '/': <Home sections={sections} />,
    '/about': <About sections={sections} />,
    '/greater-blessings': <GreaterBlessings sections={sections} />,
    '/reuse-store': <ReuseStore sections={sections} />,
    '/get-involved': <GetInvolved sections={sections} />,
    '/donate': <Donate />,
    '/contact': <Contact />,
    '/volunteer': <FormPage kind="volunteer" />,
    '/apply': <FormPage kind="apply" />,
    '/pickup': <FormPage kind="pickup" />,
  };
  return (
    <>
      <Header route={route} />
      <main>{pages[route] || pages['/']}</main>
      <Footer />
    </>
  );
}
