import { useEffect, useRef } from 'react';
import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

// "Her path": a violet line draws itself down the page as you scroll, reaching each milestone
// (school, college, career) as its photo opens in a petal frame.
export default function HerPath({ eyebrow, title, steps }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.62;
      const p = Math.min(1, Math.max(0, (start - r.top) / r.height));
      el.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="hpath section-y" aria-labelledby="hpath-title">
      <div className="container-x">
        <div className="hpath-head">
          <Eyebrow accent="violet">{eyebrow}</Eyebrow>
          <h2 id="hpath-title" className="hpath-title">
            {title}
          </h2>
        </div>

        <div ref={ref} className="hpath-list">
          <span className="hpath-rail" aria-hidden="true">
            <span className="hpath-rail-fill" />
          </span>
          <ol className="hpath-steps">
            {steps.map((step, i) => (
              <li key={step.label} className="hpath-step" data-reveal style={{ '--i': i }}>
                <span className="hpath-node" aria-hidden="true">
                  {i + 1}
                </span>
                <figure className="hpath-photo">
                  <Photo id={step.image} sizes="(min-width: 1024px) 420px, (min-width: 640px) 60vw, 80vw" />
                </figure>
                <div className="hpath-copy">
                  <span className="hpath-label">{step.label}</span>
                  <h3 className="hpath-step-title">{step.title}</h3>
                  <p className="hpath-text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
