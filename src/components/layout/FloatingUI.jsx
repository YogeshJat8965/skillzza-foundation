import { useEffect, useRef, useState } from 'react';
import { PiArrowUpBold } from 'react-icons/pi';
import { hero } from '../../data/home';
import { Button } from '../ui/primitives';
import './floating.css';

// Back-to-top with a progress ring, plus the mobile bottom CTA bar (bar={false} leaves it out,
// as on the contact and enquiry pages, which are the form already).
export default function FloatingUI({ bar = true }) {
  const [showTop, setShowTop] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const ringRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShowTop(y > 900);
      ringRef.current?.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : '0');
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // The bar appears once the hero is gone and steps aside near the closing call to action and footer.
  useEffect(() => {
    if (!bar) return undefined;
    const visible = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target.id || e.target.tagName, e.isIntersecting));
      setShowBar(!visible.get('top') && !visible.get('partner') && !visible.get('FOOTER'));
    });
    ['top', 'partner'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const footerEl = document.querySelector('footer');
    if (footerEl) io.observe(footerEl);
    return () => io.disconnect();
  }, [bar]);

  return (
    <>
      <a
        href="#top"
        className="to-top"
        data-show={showTop || undefined}
        data-lift={showBar || undefined}
        aria-label="Back to top"
      >
        <svg className="to-top-progress" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="21" className="to-top-track" />
          <circle ref={ringRef} cx="24" cy="24" r="21" className="to-top-ring" pathLength="1" />
        </svg>
        <PiArrowUpBold aria-hidden="true" />
      </a>
      {bar && (
        <div className="cta-bar" data-show={showBar || undefined}>
          <Button href={hero.secondary.href} data-focus={hero.secondary.focus} size="sm">
            {hero.secondary.label}
          </Button>
          <Button href={hero.primary.href} size="sm" variant="outline" sparkle>
            {hero.primary.label}
          </Button>
        </div>
      )}
    </>
  );
}
