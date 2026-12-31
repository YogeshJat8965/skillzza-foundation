import { government } from '../../data/home';
import map from '../../data/india-map.json';
import { SplitWords } from '../ui/primitives';

// Bounding box of a path made of absolute "x y" pairs (india-map.json uses only M and Z).
function bbox(d) {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

// The outline of one MoU state, drawn in when the band comes into view, with a pin that
// keeps pulsing where the work is. Decoration only: the states are named in the text.
function StateMap({ name, side }) {
  const state = map.states.find((s) => s.name === name);
  const dot = map.dots.find((s) => s.name === name);
  if (!state) return null;
  const [x0, y0, x1, y1] = bbox(state.d);
  const pad = (x1 - x0) * 0.06;
  const r = (x1 - x0) * 0.025;
  return (
    <div className={`gv-map gv-map-${side}`} data-reveal="fade" aria-hidden="true">
      <svg viewBox={`${x0 - pad} ${y0 - pad} ${x1 - x0 + pad * 2} ${y1 - y0 + pad * 2}`}>
        <path className="gv-map-fill" d={state.d} />
        <path className="gv-map-line" d={state.d} pathLength="1" />
        {dot && (
          <g className="gv-map-pin" style={{ '--r': r }}>
            <circle className="gv-map-ring" cx={dot.x} cy={dot.y} r={r} />
            <circle className="gv-map-dot" cx={dot.x} cy={dot.y} r={r} />
          </g>
        )}
      </svg>
    </div>
  );
}

// Warm light band, one row: "Scale the impact." on the left over Chhattisgarh's outline,
// "Working together" and its points on the right over Tripura's.
export default function GovernmentBand() {
  const [first, second] = government.states;
  return (
    <section id={government.id} className="gv" aria-labelledby="government-title">
      <StateMap name={first} side="left" />
      <StateMap name={second} side="right" />

      <div className="container-x gv-grid">
        <div className="gv-lead">
          <p className="eyebrow gv-eyebrow">{government.eyebrow}</p>
          <h2 id="government-title" className="gv-title" data-reveal="words">
            <span className="gv-title-line">
              <SplitWords text={government.title[0]} />
            </span>{' '}
            <span className="gv-title-line gv-title-accent">
              <SplitWords text={government.title[1]} start={1} />
            </span>
          </h2>
          <p className="gv-body" data-reveal style={{ '--i': 1 }}>
            {government.body}
          </p>
          <p className="gv-states" data-reveal style={{ '--i': 2 }}>
            <span className="gv-state gv-state-a">{first}</span> · <span className="gv-state gv-state-b">{second}</span>
          </p>
        </div>

        <div className="gv-work">
          <p className="eyebrow gv-eyebrow" data-reveal>
            {government.subEyebrow}
          </p>
          <h3 className="gv-sub-title" data-reveal style={{ '--i': 1 }}>
            {government.subTitle}
          </h3>
          <p className="gv-sub-body" data-reveal style={{ '--i': 2 }}>
            {government.subBody}
          </p>
          <ul className="gv-points">
            {government.points.map((p, i) => (
              <li key={p.title} className="gv-point" data-reveal style={{ '--i': i + 3 }}>
                <span className="gv-point-title">{p.title}</span>
                <span className="gv-point-text">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
