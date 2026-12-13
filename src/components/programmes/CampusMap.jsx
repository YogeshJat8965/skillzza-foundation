import { useState } from 'react';
import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

// A drawn campus with four buildings. Picking a stop walks an orange route in from the gate to
// that building and opens its card beside the map (below it on phones).
const BUILDINGS = [
  { x: 92, y: 62, w: 196, h: 124, door: [190, 186] },
  { x: 512, y: 62, w: 196, h: 124, door: [610, 186] },
  { x: 92, y: 314, w: 186, h: 112, door: [185, 314] },
  { x: 522, y: 314, w: 186, h: 112, door: [615, 314] },
];
const route = ([x, y]) => `M400 488 V250 H${x} V${y}`;
const TREES = [
  [330, 120, 18],
  [352, 92, 13],
  [462, 128, 16],
  [330, 392, 15],
  [470, 380, 19],
  [490, 410, 12],
  [60, 250, 12],
  [742, 250, 14],
  [740, 450, 16],
  [56, 452, 13],
];

export default function CampusMap({ eyebrow, title, hint, stops }) {
  const [active, setActive] = useState(0);
  const stop = stops[active];

  return (
    <section id="campus-map" className="cmap section-y" aria-labelledby="cmap-title" tabIndex={-1}>
      <div className="container-x">
        <div className="cmap-head">
          <div>
            <Eyebrow accent="orange">{eyebrow}</Eyebrow>
            <h2 id="cmap-title" className="cmap-title">
              {title}
            </h2>
          </div>
          <p className="cmap-hint">{hint}</p>
        </div>

        <div className="cmap-grid">
          <div className="cmap-board" data-reveal>
            <svg className="cmap-svg" viewBox="0 0 800 500" aria-hidden="true">
              <rect width="800" height="500" rx="34" className="cmap-ground" />
              <path d="M40 250 H760 M400 30 V500" className="cmap-road" />
              <circle cx="400" cy="250" r="50" className="cmap-plaza" />
              <circle cx="400" cy="250" r="22" className="cmap-plaza-in" />
              {TREES.map(([x, y, r]) => (
                <g key={`${x}-${y}`} className="cmap-tree">
                  <circle cx={x} cy={y} r={r} />
                  <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.45} className="cmap-tree-hi" />
                </g>
              ))}
              {BUILDINGS.map((b, i) => (
                <g key={i} className="cmap-building" data-active={i === active || undefined}>
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="16" className="cmap-wall" />
                  <rect x={b.x} y={b.y} width={b.w} height="22" rx="11" className="cmap-roof" />
                  {[0, 1, 2, 3].map((c) =>
                    [0, 1].map((r) => (
                      <rect
                        key={`${c}-${r}`}
                        x={b.x + 22 + c * ((b.w - 44) / 4)}
                        y={b.y + 40 + r * 32}
                        width={(b.w - 44) / 4 - 12}
                        height="18"
                        rx="4"
                        className="cmap-window"
                      />
                    )),
                  )}
                </g>
              ))}
              {/* The campus gate, where every visit starts. */}
              <g className="cmap-gate">
                <rect x="362" y="470" width="14" height="30" rx="4" />
                <rect x="424" y="470" width="14" height="30" rx="4" />
                <path d="M369 472 Q400 448 431 472" />
              </g>
              <path key={active} d={route(BUILDINGS[active].door)} pathLength="1" className="cmap-route" />
            </svg>

            {stops.map((s, i) => {
              const b = BUILDINGS[i];
              return (
                <button
                  key={s.id}
                  type="button"
                  className="cmap-pin"
                  style={{
                    left: `${((b.x + b.w / 2) / 800) * 100}%`,
                    top: `${((b.y + b.h / 2) / 500) * 100}%`,
                    '--i': i,
                  }}
                  aria-pressed={i === active}
                  aria-controls="cmap-card"
                  onClick={() => setActive(i)}
                >
                  <span className="cmap-pin-num">{i + 1}</span>
                  <span className="cmap-pin-label">{s.place}</span>
                  <span className="sr-only">: {s.title}</span>
                </button>
              );
            })}
          </div>

          <article id="cmap-card" className="cmap-card" aria-live="polite">
            <div key={stop.id} className="cmap-card-inner">
              <figure className="cmap-card-photo">
                <Photo id={stop.image} sizes="(min-width: 1024px) 440px, 92vw" />
              </figure>
              <p className="cmap-card-meta">
                Stop {active + 1} of {stops.length} · {stop.place}
              </p>
              <h3 className="cmap-card-title">{stop.title}</h3>
              <p className="cmap-card-text">{stop.text}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
