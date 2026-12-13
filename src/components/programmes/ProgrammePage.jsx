import { PiSquaresFourDuotone } from 'react-icons/pi';
import { useLayoutEffect, useRef } from 'react';
import NextPage from '../about/NextPage';
import PageHero from '../about/PageHero';
import Petals from '../brand/Petals';
import Star from '../brand/Star';
import FloatingUI from '../layout/FloatingUI';
import Footer from '../layout/Footer';
import { Button } from '../ui/primitives';
import { getGroup, getProgramme, nextProgramme, partnership, programmePages } from '../../data/programmes';
import { usePage } from '../../hooks/usePage';
import '../about/about.css';
import './programme.css';

// Sticky pill bar: the other programmes in this group, plus a way back to all of them.
function GroupSubNav({ current }) {
  const trackRef = useRef(null);
  const page = getProgramme(current);
  const group = getGroup(page.group);
  const pages = programmePages.filter((p) => p.group === page.group);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const active = track?.querySelector('[aria-current="page"]');
    if (!active || track.scrollWidth <= track.clientWidth) return;
    track.scrollLeft = active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2;
  }, [current]);

  return (
    <nav className="subnav" aria-label={group.label}>
      <div className="subnav-shell">
        <ul ref={trackRef} className="subnav-track">
          {pages.map((p) => (
            <li key={p.id}>
              <a
                href={p.ready ? p.path : p.fallback.href}
                data-focus={p.ready ? undefined : p.fallback.focus}
                className={`subnav-link accent-${p.accent}`}
                aria-current={p.id === current ? 'page' : undefined}
              >
                <span className="subnav-dot" aria-hidden="true" />
                {p.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#programmes" className="subnav-link subnav-all accent-navy">
              <PiSquaresFourDuotone aria-hidden="true" />
              All programmes
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

// The focus areas a programme serves; each opens that area on Our Story.
function FocusTags({ areas }) {
  return (
    <ul className="focus-tags" aria-label="Focus areas">
      {areas.map((area) => (
        <li key={area.id}>
          <a href="/about/our-story#focus-areas" data-focus={area.id} className={`focus-tag accent-${area.accent}`}>
            <area.icon aria-hidden="true" />
            {area.name}
          </a>
        </li>
      ))}
    </ul>
  );
}

function GoalStrip({ text }) {
  return (
    <section className="container-x goal-wrap" aria-label="Goal">
      <div className="goal" data-reveal>
        <Star className="goal-star" />
        <span className="goal-label">Goal</span>
        <p className="goal-line">{text}</p>
      </div>
    </section>
  );
}

// Closing band. By default navy with the home page's partnership ask; pages can pass their own
// words, button and tone (violet, red).
export function PartnerBand({
  id,
  title = partnership.title,
  body = partnership.body,
  cta = partnership.cta,
  href = '#get-involved',
  focus,
  tone,
}) {
  return (
    <section id={id} className="container-x pband-wrap" aria-labelledby="pband-title" tabIndex={id ? -1 : undefined}>
      <div className={`pband ${tone ? `pband-${tone}` : ''} on-dark`} data-reveal>
        <Petals className="pband-petals" />
        <div className="pband-copy">
          <h2 id="pband-title" className="pband-title">
            {title}
          </h2>
          <p className="pband-text">{body}</p>
        </div>
        <Button href={href} data-focus={focus} variant="light" magnetic burst>
          {cta}
        </Button>
      </div>
    </section>
  );
}

// Shared frame for every programme page: hero, group sub-nav, goal, the page's own sections,
// a closing ask and the next programme.
export default function ProgrammePage({ id, meta, hero, goal, actions, visual, closing, tone, children }) {
  usePage(meta);
  const page = getProgramme(id);
  const group = getGroup(page.group);

  return (
    <>
      <PageHero
        crumbs={['Programmes', group.label, page.label]}
        title={hero.title}
        subtitle={hero.subtitle}
        intro={hero.intro}
        tags={<FocusTags areas={hero.focus} />}
        accent={page.accent}
        tone={tone}
        actions={actions}
      >
        {visual}
      </PageHero>

      <div className={`prog-page accent-${page.accent} ${tone === 'dark' ? 'prog-dark' : ''}`}>
        <GroupSubNav current={id} />
        <GoalStrip text={goal} />
        {children}
        {closing ?? <PartnerBand />}
        <NextPage next={nextProgramme(id)} />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
