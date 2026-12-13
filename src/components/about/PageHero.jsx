import { useEffect, useRef, useState } from 'react';
import { onReady } from '../../lib/ready';
import Petals from '../brand/Petals';
import { SplitWords } from '../ui/primitives';

// Compact hero shared by inner pages: breadcrumb, headline, a short intro and a photo composition.
// The entrance waits for the intro (first visit) and replays when the hero comes back into view.
// tone="dark" gives a navy hero (Mission 2030). Programme pages add a `subtitle` under the
// headline and `tags` (the focus areas they serve).
export default function PageHero({
  crumbs,
  title,
  subtitle,
  intro,
  tags,
  accent = 'red',
  tone = 'light',
  actions,
  children,
}) {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef(null);

  useEffect(() => onReady(() => setReady(true)), []);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className={`page-hero accent-${accent} ${tone === 'dark' ? 'page-hero-dark on-dark' : ''} ${ready && visible ? 'is-in' : ''}`}
      aria-labelledby="page-title"
    >
      <div className="page-hero-bg" aria-hidden="true" />
      <Petals className="page-hero-petals" />
      <div className="container-x page-hero-grid">
        <div className="page-hero-copy">
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              {crumbs.map((crumb, i) => (
                <li key={crumb} aria-current={i === crumbs.length - 1 ? 'page' : undefined}>
                  {crumb}
                </li>
              ))}
            </ol>
          </nav>
          <h1 id="page-title" className="page-hero-title">
            <SplitWords text={title} baseDelay={120} />
          </h1>
          {subtitle && <p className="page-hero-sub">{subtitle}</p>}
          <p className="page-hero-intro">{intro}</p>
          {tags && <div className="page-hero-tags">{tags}</div>}
          {actions && <div className="page-hero-actions">{actions}</div>}
        </div>
        <div className="page-hero-visual">{children}</div>
      </div>
    </section>
  );
}
