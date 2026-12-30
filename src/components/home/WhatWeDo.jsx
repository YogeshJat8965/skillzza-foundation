import { useEffect, useRef, useState } from 'react';
import { whatWeDo } from '../../data/home';
import { photoRatio } from '../../lib/photoRatio';
import Photo from '../ui/Photo';
import { Button, Eyebrow, SplitWords } from '../ui/primitives';

const ACCENTS = ['red', 'blue', 'orange', 'violet', 'gold', 'navy'];

// The six initiatives as tabs over one card: the heading centred on a soft board, a row of pill
// tabs, and a card with the chosen initiative (its title, text and link) beside its photo.
// Every card sits in the same grid cell, so the board keeps the height of the tallest one and
// nothing jumps when the tab changes; only the chosen card is visible. Photos keep their own
// shape (nothing cropped). Phones: the tabs scroll sideways and the photo sits above the text.
export default function WhatWeDo() {
  const { items } = whatWeDo;
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);
  const stripRef = useRef(null);

  // Keep the chosen tab in view when the strip scrolls (phones), without moving the page.
  useEffect(() => {
    const strip = stripRef.current;
    const tab = tabsRef.current[active];
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  // Arrow keys, Home and End move between tabs, as in any tab list.
  const onKeyDown = (e) => {
    const n = items.length;
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let next = null;
    if (step) next = (active + step + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section id={whatWeDo.id} className="wd" aria-labelledby="what-we-do-title">
      <div className="container-x">
        <div className="wd-board">
          <header className="wd-head">
            <Eyebrow accent="blue">{whatWeDo.eyebrow}</Eyebrow>
            <h2 id="what-we-do-title" className="wd-title" data-reveal="words">
              <SplitWords text={whatWeDo.title[0]} />{' '}
              <span className="wd-title-soft">
                <SplitWords text={whatWeDo.title[1]} start={2} />
              </span>
            </h2>
            <p className="wd-intro" data-reveal style={{ '--i': 1 }}>
              {whatWeDo.body}
            </p>
          </header>

          <div ref={stripRef} className="wd-tabs" role="tablist" aria-label={whatWeDo.eyebrow} onKeyDown={onKeyDown}>
            {items.map((item, i) => (
              <button
                key={item.id}
                ref={(el) => (tabsRef.current[i] = el)}
                type="button"
                role="tab"
                id={`wd-tab-${item.id}`}
                aria-selected={i === active}
                aria-controls={item.id}
                tabIndex={i === active ? 0 : -1}
                className={`wd-tab accent-${ACCENTS[i]}`}
                onClick={() => setActive(i)}
              >
                <span className="wd-tab-dot" aria-hidden="true" />
                {item.title}
              </button>
            ))}
          </div>

          <div className="wd-cards">
            {items.map((item, i) => (
              <div
                key={item.id}
                id={item.id}
                role="tabpanel"
                aria-labelledby={`wd-tab-${item.id}`}
                className={`wd-card accent-${ACCENTS[i]}`}
                data-active={i === active || undefined}
                inert={i !== active || undefined}
              >
                <div className="wd-card-body">
                  <h3 className="wd-card-title">{item.title}</h3>
                  <p className="wd-card-text">{item.text}</p>
                  <Button href={item.link.href} data-focus={item.link.focus} className="wd-card-cta">
                    {`${item.link.label} →`}
                  </Button>
                </div>
                <div className="wd-card-media">
                  <figure className="wd-card-photo" style={{ '--r': photoRatio(item.photo).replace(' / ', '/') }}>
                    <Photo id={item.photo} sizes="(min-width: 1024px) 40vw, 90vw" />
                  </figure>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
