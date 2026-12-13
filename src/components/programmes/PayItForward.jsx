import { useEffect, useRef, useState } from 'react';
import { PiArrowsClockwiseDuotone } from 'react-icons/pi';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

const STEP_MS = 3400;

// "Pay it forward": four roles on a ring. A dot walks the ring from learner to mentor and the
// arc behind it closes the loop; then it starts again with the next learner. Moves on its own
// while in view (not with reduced motion), pauses on hover or focus, and every role is a button.
export default function PayItForward({ eyebrow, title, nodes, back }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [chosen, setChosen] = useState(false);

  const count = nodes.length;
  const active = step % count;
  const closed = step > 0 && active === 0;
  // Arc drawn so far in this lap: 0 → 1. Each lap remounts the arc so it starts empty.
  const lap = step === 0 ? 0 : Math.floor((step - 1) / count);
  const arc = step === 0 ? 0 : (((step - 1) % count) + 1) / count;

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || reduced || chosen) return undefined;
    const t = setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => clearInterval(t);
  }, [inView, paused, reduced, chosen]);

  const choose = (i) => {
    setChosen(true);
    setStep((s) => s - (s % count) + i);
  };

  const node = nodes[active];

  return (
    <section id="loop" className="loop section-y" aria-labelledby="loop-title" tabIndex={-1}>
      <div className="container-x">
        <div className="loop-head">
          <Eyebrow accent="violet">{eyebrow}</Eyebrow>
          <h2 id="loop-title" className="loop-title">
            {title}
          </h2>
        </div>

        <div
          ref={ref}
          className="loop-grid"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="loop-stage" data-reveal style={{ '--turn': `${step * (360 / count)}deg` }}>
            <svg className="loop-ring" viewBox="0 0 400 400" aria-hidden="true">
              <circle className="loop-track" cx="200" cy="200" r="160" />
              <circle
                key={lap}
                className="loop-arc"
                cx="200"
                cy="200"
                r="160"
                pathLength="1"
                style={{ strokeDashoffset: 1 - arc }}
              />
            </svg>
            <span className="loop-orbit" aria-hidden="true">
              <span className="loop-dot" />
            </span>

            <div className="loop-photos" aria-hidden="true">
              {nodes.map((n, i) => (
                <figure key={n.id} className={`loop-photo ${i === active ? 'is-active' : ''}`}>
                  <Photo id={n.image} sizes="(min-width: 1024px) 240px, 46vw" />
                </figure>
              ))}
            </div>

            <ul className="loop-nodes">
              {nodes.map((n, i) => (
                <li key={n.id} className={`loop-node loop-node-${i}`}>
                  <button
                    type="button"
                    className={`loop-pill ${i === active ? 'is-active' : ''}`}
                    aria-pressed={i === active}
                    aria-controls="loop-card"
                    onClick={() => choose(i)}
                  >
                    {n.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="loop-side">
            <article id="loop-card" className="loop-card" aria-live={chosen ? 'polite' : 'off'}>
              <p className="loop-card-step">
                Step {active + 1} of {count}
              </p>
              <h3 key={node.id} className="loop-card-title">
                {node.title}
              </h3>
              <p key={`${node.id}-text`} className="loop-card-text">
                {node.text}
              </p>
            </article>
            <p className={`loop-back ${closed ? 'is-on' : ''}`}>
              <PiArrowsClockwiseDuotone aria-hidden="true" />
              {back}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
