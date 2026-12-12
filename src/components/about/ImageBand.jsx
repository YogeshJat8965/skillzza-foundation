import { useLayoutEffect, useRef } from 'react';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery';
import { gsap } from '../../lib/motion';
import Photo from '../ui/Photo';
import { SplitWords } from '../ui/primitives';

// Full-width photo with one line set large over it; the photo drifts slower than the page.
export default function ImageBand({ image, line }) {
  const ref = useRef(null);
  const wide = useMediaQuery('(min-width: 768px)');
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (!wide || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.img-band-photo img',
        { yPercent: -9 },
        {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [wide, reduced]);

  return (
    <section ref={ref} className="img-band" aria-label={line}>
      <div className="img-band-photo">
        <Photo id={image} sizes="100vw" />
      </div>
      <span className="img-band-shade" aria-hidden="true" />
      <div className="container-x img-band-inner">
        <p className="img-band-line" data-reveal="words" aria-hidden="true">
          <SplitWords text={line} />
        </p>
      </div>
    </section>
  );
}
