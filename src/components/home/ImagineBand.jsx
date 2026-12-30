import { useLayoutEffect, useRef } from 'react';
import { imagine } from '../../data/home';
import { gsap } from '../../lib/motion';
import { photoRatio } from '../../lib/photoRatio';
import Photo from '../ui/Photo';

// A short full-width banner: "Imagine. Learn. Create." on one line (the words light up one by
// one as it scrolls in), a line of text and four small tags on navy, with the photo filling the
// right side and melting into the navy.
export default function ImagineBand() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        root.querySelectorAll('.hi-word'),
        { opacity: 0.16, y: 14 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.35,
          ease: 'power2.out',
          scrollTrigger: { trigger: root.querySelector('.hi-title'), start: 'top 82%', end: 'bottom 55%', scrub: 0.6 },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} id={imagine.id} className="hi on-dark" aria-labelledby="imagine-title">
      <div className="hi-media" style={{ '--ratio': photoRatio(imagine.photo) }}>
        <Photo id={imagine.photo} sizes="(min-width: 768px) 40vw, 100vw" />
      </div>

      <div className="container-x hi-inner">
        <p className="eyebrow hi-eyebrow">{imagine.eyebrow}</p>
        <h2 id="imagine-title" className="hi-title">
          {imagine.words.map((w) => (
            <span key={w} className="hi-word">
              {w}{' '}
            </span>
          ))}
        </h2>

        <p className="hi-text" data-reveal>
          <strong className="hi-lead">{imagine.title}</strong> {imagine.body}
        </p>

        <ul className="hi-skills" data-reveal style={{ '--i': 1 }}>
          {imagine.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
