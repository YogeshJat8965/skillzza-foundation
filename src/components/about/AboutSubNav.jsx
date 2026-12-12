import { useLayoutEffect, useRef } from 'react';
import { linkedAboutPages } from '../../data/about/pages';

// Sticky pill bar for moving between the About pages. On narrow screens it scrolls sideways and
// starts with the current page centred.
export default function AboutSubNav({ current }) {
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const active = track?.querySelector('[aria-current="page"]');
    if (!active || track.scrollWidth <= track.clientWidth) return;
    track.scrollLeft = active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2;
  }, [current]);

  return (
    <nav className="subnav" aria-label="About Us">
      <div className="subnav-shell">
        <ul ref={trackRef} className="subnav-track">
          {linkedAboutPages.map((page) => (
            <li key={page.id}>
              <a
                href={page.ready ? page.path : page.fallback}
                className={`subnav-link accent-${page.accent}`}
                aria-current={page.id === current ? 'page' : undefined}
              >
                <span className="subnav-dot" aria-hidden="true" />
                {page.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
