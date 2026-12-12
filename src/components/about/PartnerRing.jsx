import { useState } from 'react';
import { focusAreas } from '../../data/about/focusAreas';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import Petals from '../brand/Petals';
import Photo from '../ui/Photo';
import { Eyebrow, SplitWords } from '../ui/primitives';

const areaById = Object.fromEntries(focusAreas.map((a) => [a.id, a]));

// Six kinds of partners around the logo's petals, each joined to the centre by a line that
// draws in as the section arrives. Picking one (hover, focus or tap) opens its card beside the
// ring. Phones and tablets get a plain list of cards instead.
export default function PartnerRing({ eyebrow, title, areasLabel, items }) {
  const wide = useMediaQuery('(min-width: 1024px)');
  return (
    <section className="pr section-y" aria-labelledby="pr-title">
      <div className="container-x">
        <header className="pr-head">
          <Eyebrow accent="orange">{eyebrow}</Eyebrow>
          <h2 id="pr-title" className="pr-title" data-reveal="words">
            <SplitWords text={title} />
          </h2>
        </header>
        {wide ? (
          <Ring items={items} areasLabel={areasLabel} />
        ) : (
          <ul className="pr-list">
            {items.map((item, i) => (
              <li key={item.id} className={`pr-item accent-${item.accent}`} data-reveal style={{ '--i': i % 2 }}>
                <div className="pr-item-photo">
                  <Photo id={item.image} sizes="120px" />
                </div>
                <Detail item={item} areasLabel={areasLabel} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Areas({ label, ids }) {
  return (
    <div className="pr-areas">
      <p className="pr-areas-label">{label}</p>
      <ul className="pr-chips">
        {ids.map((id) => {
          const area = areaById[id];
          return (
            <li key={id} className={`pr-chip accent-${area.accent}`}>
              <span className="pr-chip-dot" aria-hidden="true" />
              {area.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Detail({ item, areasLabel, number }) {
  return (
    <div className="pr-detail">
      {number && (
        <span className="pr-detail-num" aria-hidden="true">
          {number}
        </span>
      )}
      <h3 className="pr-name">{item.name}</h3>
      <p className="pr-line">{item.line}</p>
      <Areas label={areasLabel} ids={item.areas} />
      <p className="pr-slot">{item.slot}</p>
    </div>
  );
}

function Ring({ items, areasLabel }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  const n = items.length;
  // Bubble centres on a circle, starting at the top, in % of the square ring.
  const points = items.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + 38 * Math.cos(a), y: 50 + 38 * Math.sin(a) };
  });

  return (
    <div className="pr-stage">
      <div className="pr-ring" data-reveal="ring">
        <svg className="pr-lines" viewBox="0 0 100 100" aria-hidden="true">
          {points.map((p, i) => (
            <line
              key={items[i].id}
              x1="50"
              y1="50"
              x2={p.x}
              y2={p.y}
              pathLength="1"
              className={`pr-line-path accent-${items[i].accent}`}
              data-active={i === active || undefined}
              style={{ '--i': i }}
            />
          ))}
        </svg>
        <span className="pr-core" aria-hidden="true">
          <Petals className="pr-core-petals" />
        </span>
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            className={`pr-bubble accent-${it.accent}`}
            style={{ left: `${points[i].x}%`, top: `${points[i].y}%`, '--i': i }}
            aria-pressed={i === active}
            aria-controls="pr-card"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span className="pr-bubble-photo">
              <Photo id={it.image} sizes="140px" alt="" />
            </span>
            <span className="pr-bubble-name">{it.name}</span>
          </button>
        ))}
      </div>

      <div id="pr-card" className={`pr-card accent-${item.accent}`} aria-live="polite">
        <div key={item.id} className="pr-card-inner">
          <div className="pr-card-photo">
            <Photo id={item.image} sizes="460px" />
          </div>
          <Detail item={item} areasLabel={areasLabel} number={`${String(active + 1).padStart(2, '0')} / 0${n}`} />
        </div>
      </div>
    </div>
  );
}
