import { useCallback, useEffect, useRef, useState } from 'react';
import { focusAreas } from '../../data/about/focusAreas';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery';
import Photo from '../ui/Photo';
import { Eyebrow, SplitWords } from '../ui/primitives';

const AUTOPLAY_MS = 6500;
const pad = (n) => String(n + 1).padStart(2, '0');

// A link elsewhere (e.g. a focus-area chip on the Vision page) can open this section on one area:
// scrollToId announces it with an 'skz:focus' event carrying the area id.
function useAreaPick(onPick) {
  const pickRef = useRef(onPick);
  useEffect(() => {
    pickRef.current = onPick;
  });
  useEffect(() => {
    const onFocus = (e) => {
      const { section, focus } = e.detail ?? {};
      const index = focusAreas.findIndex((a) => a.id === focus);
      if (section === 'focus-areas' && index >= 0) pickRef.current(index);
    };
    window.addEventListener('skz:focus', onFocus);
    return () => window.removeEventListener('skz:focus', onFocus);
  }, []);
}

// The five focus areas. Every goal is always readable in the list; the photo beside it follows
// whichever area is active (hover, focus, tap, or a slow autoplay while the section is on screen).
// Phones get a swipeable card per area instead, each with its own photo.
export default function FocusAreas({ eyebrow, title, goalLabel }) {
  const wide = useMediaQuery('(min-width: 1024px)');
  return (
    <section id="focus-areas" className="focus-areas section-y" aria-labelledby="focus-title">
      <div className="container-x">
        <header className="fa-head">
          <Eyebrow accent="red">{eyebrow}</Eyebrow>
          <h2 id="focus-title" className="fa-title" data-reveal="words">
            <SplitWords text={title} />
          </h2>
        </header>
        {wide ? <Showcase goalLabel={goalLabel} /> : <Cards goalLabel={goalLabel} />}
      </div>
    </section>
  );
}

function Showcase({ goalLabel }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduced = useReducedMotion();
  const rootRef = useRef(null);
  const activeRef = useRef(0);

  const select = useCallback((i) => {
    if (i === activeRef.current) return;
    setPrev(activeRef.current);
    activeRef.current = i;
    setActive(i);
  }, []);

  // Autoplay only while the showcase is on screen, never under reduced motion, and never again
  // once someone has picked an area themselves.
  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.45 });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, [reduced]);

  useAreaPick((i) => {
    select(i);
    setStopped(true);
  });

  const running = playing && !held && !stopped && !reduced;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => select((active + 1) % focusAreas.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [running, active, select]);

  const area = focusAreas[active];
  return (
    <div
      ref={rootRef}
      className={`fa-showcase accent-${area.accent}`}
      data-running={running || undefined}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <ol className="fa-list">
        {focusAreas.map((item, i) => {
          const Icon = item.icon;
          const isActive = i === active;
          return (
            <li
              key={item.id}
              className={`fa-row accent-${item.accent}`}
              data-active={isActive || undefined}
              data-reveal
              style={{ '--i': i }}
            >
              <button
                type="button"
                className="fa-row-button"
                aria-pressed={isActive}
                aria-controls="fa-stage"
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                onClick={() => {
                  select(i);
                  setStopped(true);
                }}
              >
                <span className="fa-num" aria-hidden="true">
                  {pad(i)}
                </span>
                <span className="fa-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="fa-row-text">
                  <span className="fa-name">{item.name}</span>
                  <span className="fa-goal">
                    <span className="fa-goal-label">{goalLabel}</span> {item.goal}
                  </span>
                </span>
              </button>
              <div className="fa-detail" inert={!isActive}>
                <p>{item.detail}</p>
              </div>
              <span className="fa-progress" aria-hidden="true" />
            </li>
          );
        })}
      </ol>

      <div id="fa-stage" className="fa-stage" aria-live="polite">
        {focusAreas.map((item, i) => (
          <figure
            key={item.id}
            className={`fa-photo accent-${item.accent}`}
            data-state={i === active ? 'active' : i === prev ? 'prev' : undefined}
            aria-hidden={i !== active}
          >
            <Photo id={item.image} sizes="(min-width: 1280px) 600px, 46vw" />
          </figure>
        ))}
        <div className="fa-stage-label" aria-hidden="true">
          <span className="fa-stage-num">{pad(active)}</span>
          <span className="fa-stage-of">/ {pad(focusAreas.length - 1)}</span>
        </div>
        <p className="fa-stage-name">
          <span className="fa-stage-dot" aria-hidden="true" />
          {area.name}
        </p>
      </div>
    </div>
  );
}

function Cards({ goalLabel }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index))),
      { root: track, threshold: 0.6 },
    );
    track.querySelectorAll('.fa-card').forEach((card) => io.observe(card));
    return () => io.disconnect();
  }, []);

  const jump = (i) => {
    const track = trackRef.current;
    const card = track.children[i];
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: 'smooth',
    });
  };
  useAreaPick(jump);

  return (
    <div className="fa-cards">
      <ul className="fa-chips">
        {focusAreas.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              className={`fa-chip accent-${item.accent}`}
              aria-pressed={i === active}
              onClick={() => jump(i)}
            >
              <span className="fa-chip-dot" aria-hidden="true" />
              {item.name}
            </button>
          </li>
        ))}
      </ul>
      {/* Focusable so keyboard users can scroll the cards with the arrow keys. */}
      <ol ref={trackRef} className="fa-track" tabIndex={0} aria-labelledby="focus-title">
        {focusAreas.map((item, i) => {
          const Icon = item.icon;
          return (
            <li key={item.id} className={`fa-card accent-${item.accent}`} data-index={i}>
              <div className="fa-card-photo">
                <Photo id={item.image} sizes="86vw" />
                <span className="fa-card-num" aria-hidden="true">
                  {pad(i)}
                </span>
              </div>
              <div className="fa-card-body">
                <p className="fa-card-name">
                  <span className="fa-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  {item.name}
                </p>
                <p className="fa-card-goal">
                  <span className="fa-goal-label">{goalLabel}</span> {item.goal}
                </p>
                <p className="fa-card-detail">{item.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="fa-dots" aria-hidden="true">
        {focusAreas.map((item, i) => (
          <span key={item.id} className={`accent-${item.accent}`} data-active={i === active || undefined} />
        ))}
      </div>
    </div>
  );
}
