import { useEffect, useRef, useState } from 'react';
import { PiPauseFill, PiPlayFill } from 'react-icons/pi';
import { hero, numbers } from '../../data/home';
import { prefersReducedMotion } from '../../lib/motion';
import { onReady } from '../../lib/ready';
import Photo from '../ui/Photo';
import { Button, SplitWords } from '../ui/primitives';
import CountUp from './CountUp';

const SLIDE_MS = 6000;

// Full-screen hero: three photos crossfade behind fixed text. The active dot's fill line is the
// timer (its CSS animation ends → next slide), so pausing the animation pauses the slider.
// Pauses while the text or controls are hovered or focused, the tab is hidden or the hero is off
// screen. With reduced motion it starts paused; the button always lets people stop or restart it.
// The numbers strip sits inside the hero, so photo, text and numbers fit one screen on any laptop.
export default function HomeHero() {
  const { slides } = hero;
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const sectionRef = useRef(null);
  const swipe = useRef(null);

  const running = !userPaused && !held && onScreen && pageVisible;

  const go = (next) => {
    const to = (next + slides.length) % slides.length;
    if (to === index) return;
    setPrev(index);
    setIndex(to);
  };

  useEffect(() => onReady(() => setReady(true)), []);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    io.observe(sectionRef.current);
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse') return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) go(index + (dx < 0 ? 1 : -1));
  };

  const hold = {
    onPointerEnter: (e) => e.pointerType === 'mouse' && setHeld(true),
    onPointerLeave: (e) => e.pointerType === 'mouse' && setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: (e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false),
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hh on-dark"
      data-running={running || undefined}
      aria-labelledby="hero-title"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (swipe.current = null)}
    >
      <div className="hh-slides">
        {slides.map((slide, i) => (
          <div
            key={slide.photo}
            className="hh-slide"
            data-state={i === index ? 'active' : i === prev ? 'prev' : undefined}
            aria-hidden={i !== index || undefined}
          >
            <Photo id={slide.photo} sizes="100vw" priority={i === 0} />
          </div>
        ))}
      </div>

      <div className={`container-x hh-inner ${ready ? 'is-in' : ''}`}>
        <div className="hh-copy" {...hold}>
          <p className="hh-eyebrow hh-step" style={{ '--s': 0 }}>
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hh-title">
            <SplitWords text={hero.title} baseDelay={120} />
          </h1>
          <p className="hh-body hh-step" style={{ '--s': 3 }}>
            {hero.body}
          </p>
          <div className="hh-ctas hh-step" style={{ '--s': 4 }}>
            <Button href={hero.primary.href}>{`${hero.primary.label} →`}</Button>
            <Button href={hero.secondary.href} data-focus={hero.secondary.focus} variant="ghost-light">
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        <div className="hh-foot hh-step" style={{ '--s': 5 }}>
          <p className="hh-note">{hero.note}</p>
          <div className="hh-controls" role="group" aria-label="Hero photos" {...hold}>
            {slides.map((slide, i) => (
              <button
                key={slide.photo}
                type="button"
                className="hh-dot"
                aria-label={`Photo ${i + 1} of ${slides.length}: ${slide.label}`}
                aria-current={i === index || undefined}
                onClick={() => go(i)}
              >
                {i === index && (
                  <span
                    key={index}
                    className="hh-dot-fill"
                    style={{ '--slide-ms': `${SLIDE_MS}ms` }}
                    onAnimationEnd={() => go(index + 1)}
                  />
                )}
              </button>
            ))}
            <button
              type="button"
              className="hh-toggle"
              aria-label={userPaused ? 'Play the photo slider' : 'Pause the photo slider'}
              onClick={() => setUserPaused((p) => !p)}
            >
              {userPaused ? <PiPlayFill aria-hidden="true" /> : <PiPauseFill aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <div className="container-x hn-wrap">
        <ul className={`hn ${ready ? 'is-in' : ''}`}>
          {numbers.map((n) => (
            <li key={n.label} className="hn-item">
              <span className="hn-value">
                <CountUp value={n.value} start={ready} />
              </span>
              <span className="hn-label">{n.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
