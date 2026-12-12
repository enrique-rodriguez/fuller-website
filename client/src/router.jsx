import { useEffect, useState } from 'react';

const path = () => (window.location.hash.replace(/^#/, '') || '/').split('?')[0];

export function useRoute() {
  const [route, setRoute] = useState(path());
  useEffect(() => {
    const on = () => { setRoute(path()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

// Internal link: <Link to="/about">. External links use <Btn href="https://...">.
export const Link = ({ to, ...p }) => <a href={`#${to}`} {...p} />;
