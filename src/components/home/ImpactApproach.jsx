import { useState } from 'react';
import {
  PiChalkboardTeacherDuotone,
  PiChartLineUpDuotone,
  PiMapTrifoldDuotone,
  PiRobotDuotone,
  PiUsersThreeDuotone,
} from 'react-icons/pi';
import { impact } from '../../data/home';
import map from '../../data/india-map.json';
import { ArrowLink, Eyebrow, SplitWords } from '../ui/primitives';

// "Our approach" cards: one icon from the site's icon set (Phosphor) and one colour per point, in
// the order the points are listed.
const POINT_ICONS = [
  [PiMapTrifoldDuotone, 'red'], // state and district-level programmes
  [PiChalkboardTeacherDuotone, 'blue'], // onsite and online training
  [PiUsersThreeDuotone, 'orange'], // trainer and volunteer network
  [PiRobotDuotone, 'violet'], // learning with AI tools
  [PiChartLineUpDuotone, 'gold'], // assessment and impact measurement
];

// Order the states fill in = the order ma'am lists them.
const order = (name) => impact.states.indexOf(name);

// "Our impact": the seven states fill in one by one on an India map, with their names beside
// it (pointing at a name lights its state, and the other way round). "Our approach" follows as
// outlined cards, each with an icon.
export default function ImpactApproach() {
  const [hot, setHot] = useState(null);
  const { approach } = impact;

  return (
    <section id={impact.id} className="im" aria-labelledby="impact-title">
      <div className="container-x im-grid">
        <div className="im-copy">
          <Eyebrow accent="orange">{impact.eyebrow}</Eyebrow>
          <h2 id="impact-title" className="im-title" data-reveal="words">
            <SplitWords text={impact.title} />
          </h2>
          <p className="im-body" data-reveal style={{ '--i': 1 }}>
            {impact.body}
          </p>
          <p className="im-states-label" data-reveal style={{ '--i': 2 }}>
            {impact.statesLabel}
          </p>
          <ul className="im-states" data-reveal style={{ '--i': 3 }}>
            {impact.states.map((name) => (
              <li
                key={name}
                className="im-state-name"
                data-hot={hot === name || undefined}
                onPointerEnter={() => setHot(name)}
                onPointerLeave={() => setHot(null)}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>

        <figure className="im-map" data-reveal="fade">
          <svg
            viewBox={map.viewBox}
            role="img"
            aria-label={`Map of India with the states where we work: ${impact.states.join(', ')}`}
          >
            <path className="im-country" d={map.country} />
            {map.states.map((s) => (
              <path
                key={s.name}
                className="im-state"
                d={s.d}
                style={{ '--n': order(s.name) }}
                data-hot={hot === s.name || undefined}
                onPointerEnter={() => setHot(s.name)}
                onPointerLeave={() => setHot(null)}
              />
            ))}
            {map.dots.map((d) => (
              <g
                key={d.name}
                className="im-dot"
                transform={`translate(${d.x} ${d.y})`}
                style={{ '--n': order(d.name) }}
                data-hot={hot === d.name || undefined}
              >
                <circle className="im-dot-pulse" r="9" />
                <circle className="im-dot-core" r="4.5" />
              </g>
            ))}
          </svg>
        </figure>
      </div>

      <div className="container-x im-approach">
        <div className="im-approach-head">
          <Eyebrow accent="red">{approach.eyebrow}</Eyebrow>
          <h3 className="im-approach-title" data-reveal="words">
            <SplitWords text={approach.title} />
          </h3>
          <p className="im-approach-body" data-reveal style={{ '--i': 1 }}>
            {approach.body}
          </p>
          <ArrowLink href={approach.link.href} data-focus={approach.link.focus} data-reveal style={{ '--i': 2 }}>
            {`${approach.link.label} →`}
          </ArrowLink>
        </div>
        <ul className="im-points">
          {approach.points.map((point, i) => {
            const [Icon, accent] = POINT_ICONS[i];
            return (
              <li key={point} className={`im-point accent-${accent}`} data-reveal style={{ '--i': i }}>
                <Icon className="im-point-icon" aria-hidden="true" />
                <span>{point}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
