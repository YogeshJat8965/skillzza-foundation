import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import NextPage from '../about/NextPage';
import PageHero from '../about/PageHero';
import FloatingUI from '../layout/FloatingUI';
import Footer from '../layout/Footer';
import { PartnerBand } from '../programmes/ProgrammePage';
import { hubPages, nextHubPage } from '../../data/hub';
import { navigation } from '../../data/navigation';
import { usePage } from '../../hooks/usePage';
import { scrollToId } from '../../lib/scroll';
import '../about/about.css';
import '../programmes/programme.css';
import './hub.css';

// Sticky pill bar with every link of this page's navbar menu, so the sibling pages and the home
// sections the menu points to are one tap away.
function MenuSubNav({ menu, current }) {
  const trackRef = useRef(null);
  const item = navigation.find((m) => m.id === menu);
  const links = item.groups.flatMap((g) => g.links);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const active = track?.querySelector('[aria-current="page"]');
    if (!active || track.scrollWidth <= track.clientWidth) return;
    track.scrollLeft = active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2;
  }, [current]);

  return (
    <nav className="subnav" aria-label={item.label}>
      <div className="subnav-shell">
        <ul ref={trackRef} className="subnav-track">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                data-focus={link.focus}
                className={`subnav-link accent-${item.accent}`}
                aria-current={link.href === current ? 'page' : undefined}
              >
                <span className="subnav-dot" aria-hidden="true" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// Frame for the pages behind navbar links that had no home section: hero, the menu's sub-nav,
// the page's own sections, a closing band and the next page in the same menu.
export default function HubPage({ id, meta, hero, actions, visual, closing, next, children }) {
  usePage(meta);
  const page = hubPages.find((p) => p.id === id);
  const menu = navigation.find((m) => m.id === (page.nav ?? page.menu));
  const { hash, state } = useLocation();

  // Opened at a section (e.g. a footer link to /impact/reports#transparency): go straight to it.
  useEffect(() => {
    if (!hash) return undefined;
    const raf = requestAnimationFrame(() => scrollToId(hash.slice(1), { focus: state?.focus }));
    return () => cancelAnimationFrame(raf);
  }, [hash, state]);

  return (
    <>
      <PageHero
        crumbs={[menu.label, page.label]}
        title={hero.title}
        subtitle={hero.subtitle}
        intro={hero.intro}
        accent={page.accent}
        actions={actions}
      >
        {visual}
      </PageHero>

      <div className={`hub-page accent-${page.accent}`}>
        <MenuSubNav menu={page.nav ?? page.menu} current={page.path} />
        {children}
        {closing && <PartnerBand {...closing} />}
        <NextPage next={next ?? nextHubPage(id)} />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
