import { useEffect, useRef, useState } from 'react';
import { PiArrowUpRightBold } from 'react-icons/pi';
import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

const pad = (n) => String(n).padStart(2, '0');

// "One school, three upgrades": on wide screens the photo frame stays pinned while the three
// upgrades scroll past, and each one wipes its photo up over the last. On phones and tablets
// every upgrade simply carries its own photo.
export default function SchoolUpgrades({ eyebrow, title, steps }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(Number(entry.target.dataset.index))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="upg section-y" aria-labelledby="upg-title">
      <div className="container-x">
        <Eyebrow accent="blue">{eyebrow}</Eyebrow>
        <h2 id="upg-title" className="upg-title">
          {title}
        </h2>

        <div className="upg-grid">
          <div className="upg-stage" aria-hidden="true">
            <div className="upg-frame">
              {steps.map((step, i) => (
                <div
                  key={step.label}
                  className="upg-shot"
                  data-state={i === active ? 'active' : i < active ? 'past' : 'next'}
                >
                  <Photo id={step.image} sizes="(min-width: 1024px) 46vw, 1px" alt="" />
                </div>
              ))}
              <span className="upg-count">
                <b>{pad(active + 1)}</b> / {pad(steps.length)}
              </span>
            </div>
            <ol className="upg-rail">
              {steps.map((step, i) => (
                <li key={step.label} data-on={i <= active || undefined}>
                  {step.label}
                </li>
              ))}
            </ol>
          </div>

          <ol className="upg-steps">
            {steps.map((step, i) => (
              <li
                key={step.label}
                ref={(el) => (stepRefs.current[i] = el)}
                data-index={i}
                className="upg-step"
                data-active={i === active || undefined}
              >
                {/* The wipe sits on an inner layer: a fully clipped element never counts as on screen. */}
                <figure className="upg-step-photo" data-reveal>
                  <span className="upg-step-clip">
                    <Photo id={step.image} sizes="(min-width: 640px) 80vw, 92vw" />
                  </span>
                </figure>
                <span className="upg-num">
                  {pad(i + 1)} · {step.label}
                </span>
                <h3 className="upg-step-title">{step.title}</h3>
                <p className="upg-step-text">{step.text}</p>
                {step.labs && (
                  <ul className="upg-labs">
                    {step.labs.map((lab) => (
                      <li key={lab.id}>
                        <a href="#labs" data-focus={lab.id} className={`upg-lab accent-${lab.accent}`}>
                          {lab.title}
                          <PiArrowUpRightBold aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
