import { useLayoutEffect, useRef } from 'react';
import { about } from '../../data/home';
import { gsap } from '../../lib/motion';
import { photoRatio } from '../../lib/photoRatio';
import Photo from '../ui/Photo';
import { Eyebrow, SplitWords } from '../ui/primitives';

// Three photos of children laid out like prints on a table: white borders, a slight tilt, each
// overlapping the next (top left, a tall one on the right, bottom left). Beside them the story and
// four plain lines ("For every learner…"). Every photo keeps its own shape, so nothing is cropped.
// On scroll the prints drift at different speeds, so the stack reads as layered. No icons.
const DRIFT = [16, 30, 10];

export default function WhoWeAre() {
  const mediaRef = useRef(null);
  const printsRef = useRef([]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      printsRef.current.forEach((print, i) =>
        gsap.fromTo(
          print,
          { y: DRIFT[i] },
          {
            y: -DRIFT[i],
            ease: 'none',
            scrollTrigger: { trigger: mediaRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        ),
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id={about.id} className="hw" aria-labelledby="who-we-are-title">
      <div className="container-x hw-grid">
        <div ref={mediaRef} className="hw-media">
          {about.photos.map((id, i) => (
            <div key={id} className={`hw-shot hw-shot-${i + 1}`} data-reveal style={{ '--i': i }}>
              <figure ref={(el) => (printsRef.current[i] = el)} className="hw-print">
                <div className="hw-pic" style={{ aspectRatio: photoRatio(id) }}>
                  <Photo id={id} sizes="(min-width: 1024px) 28vw, 62vw" />
                </div>
              </figure>
            </div>
          ))}
        </div>

        <div className="hw-copy">
          <Eyebrow accent="red">{about.eyebrow}</Eyebrow>
          <h2 id="who-we-are-title" className="hw-title" data-reveal="words">
            <SplitWords text={about.title} />
          </h2>
          {about.body.map((p, i) => (
            <p key={i} className="hw-body" data-reveal style={{ '--i': i + 1 }}>
              {p}
            </p>
          ))}
          <ul className="hw-pillars">
            {about.pillars.map((p, i) => (
              <li key={p.label} className="hw-pillar" data-reveal style={{ '--i': i + 2 }}>
                <span className="hw-pillar-label">{p.label}</span>
                <span className="hw-pillar-text">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
