import { useLayoutEffect, useRef } from 'react';
import { focusAreas } from '../../data/about/focusAreas';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery';
import { ScrollTrigger } from '../../lib/motion';
import images from '../../data/images.generated.json';
import Photo from '../ui/Photo';
import { Odometer } from '../ui/primitives';

const areaById = Object.fromEntries(focusAreas.map((a) => [a.id, a]));

// The four 2030 targets. On desktop each one starts as a giant number with its photo showing
// through the letters; scrolling zooms into the number until the photo fills the screen and the
// target settles in the corner with its focus areas. Phones, tablets and reduced motion get a
// photo card per target with the number rolling in.
export default function Targets2030({ areasLabel, items }) {
  const wide = useMediaQuery('(min-width: 1024px)');
  const reduced = useReducedMotion();
  const cinematic = wide && !reduced;

  return (
    <section className={`m30-targets ${cinematic ? 'is-cinematic' : 'container-x section-y'}`} aria-label="Targets">
      {items.map((item, i) =>
        cinematic ? (
          <Cinematic key={item.label} item={item} index={i} total={items.length} areasLabel={areasLabel} />
        ) : (
          <Card key={item.label} item={item} index={i} areasLabel={areasLabel} />
        ),
      )}
    </section>
  );
}

function Areas({ label, ids }) {
  return (
    <div className="m30-areas">
      <p className="m30-areas-label">{label}</p>
      <ul className="m30-chips">
        {ids.map((id) => {
          const area = areaById[id];
          const Icon = area.icon;
          return (
            <li key={id} className={`m30-chip accent-${area.accent}`}>
              <Icon aria-hidden="true" />
              {area.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Cinematic({ item, index, total, areasLabel }) {
  const ref = useRef(null);

  // Scroll progress through the tall panel drives everything in CSS through --p (0 → 1).
  useLayoutEffect(() => {
    const el = ref.current;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => el.style.setProperty('--p', self.progress.toFixed(4)),
    });
    return () => st.kill();
  }, []);

  const photo = `url(/images/${item.image}-1600.webp)`;
  const focus = images[item.image].focus;

  return (
    <article ref={ref} className={`m30-panel accent-${item.accent}`} aria-labelledby={`m30-t${index}`}>
      <div className="m30-sticky">
        <div className="m30-full">
          <Photo id={item.image} sizes="100vw" alt="" />
          <span className="m30-shade" aria-hidden="true" />
        </div>

        <div className="m30-mask" aria-hidden="true" style={{ backgroundImage: photo, backgroundPosition: focus }}>
          <span>{item.value}</span>
        </div>
        <p className="m30-count" aria-hidden="true">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
        <p className="m30-lead" aria-hidden="true">
          {item.label}
        </p>

        <div className="m30-info container-x">
          <div className="m30-info-card">
            <h3 id={`m30-t${index}`} className="m30-info-title">
              <span className="m30-info-value">{item.value}</span>
              <span className="m30-info-label">{item.label}</span>
            </h3>
            <Areas label={areasLabel} ids={item.areas} />
          </div>
        </div>
      </div>
    </article>
  );
}

function Card({ item, index, areasLabel }) {
  return (
    <article className={`m30-card accent-${item.accent}`} data-reveal style={{ '--i': index % 2 }}>
      <div className="m30-card-photo">
        <Photo id={item.image} sizes="(min-width: 640px) 46vw, 92vw" />
      </div>
      <div className="m30-card-body">
        <h3 className="m30-info-title">
          <Odometer value={item.value} className="m30-info-value" unitClassName="m30-info-unit" />
          <span className="m30-info-label">{item.label}</span>
        </h3>
        <Areas label={areasLabel} ids={item.areas} />
      </div>
    </article>
  );
}
