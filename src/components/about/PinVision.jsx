import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import Photo from '../ui/Photo';
import { Eyebrow, SplitWords } from '../ui/primitives';

const STEP_MS = 3400;
const DIGITS = [...'0123456789'];

// The vision line, then a six-box pin code (like the one on every Indian form) that rolls from
// one real town to the next while the photo beside it changes. The place changes; the young
// person doesn't. Runs only while on screen; reduced motion shows the first town and stops.
export default function PinVision({ eyebrow, statement, caption, places }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reduced) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % places.length), STEP_MS);
    return () => clearTimeout(t);
  }, [visible, reduced, active, places.length]);

  const current = places[active];

  return (
    <section ref={ref} className={`pinv section-y ${visible ? 'is-live' : ''}`} aria-labelledby="vision-title">
      <div className="pinv-bg" aria-hidden="true" />
      <div className="container-x pinv-grid">
        <div className="pinv-copy">
          <Eyebrow accent="gold">{eyebrow}</Eyebrow>
          <h2 id="vision-title" className="pinv-statement" data-reveal="words">
            <SplitWords text={statement} />
          </h2>

          <div className="pinv-code" aria-hidden="true">
            <span className="pinv-code-label">PIN</span>
            <span className="pinv-boxes">
              {[...current.pin].map((digit, i) => (
                <span key={i} className="pinv-box">
                  <span className="pinv-strip" style={{ '--to': Number(digit), '--c': i }}>
                    {DIGITS.map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </span>
                </span>
              ))}
            </span>
            <span key={current.place} className="pinv-place">
              {current.place}
            </span>
          </div>

          <p className="pinv-caption" data-reveal>
            {caption}
          </p>
        </div>

        <div className="pinv-visual" aria-hidden="true">
          <div className="pinv-frame">
            {places.map((p, i) => (
              <figure key={p.image} className="pinv-photo" data-active={i === active || undefined}>
                <Photo id={p.image} alt="" sizes="(min-width: 1024px) 520px, 92vw" />
              </figure>
            ))}
          </div>
          <ol className="pinv-ticks">
            {places.map((p, i) => (
              <li key={p.pin} data-active={i === active || undefined} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
