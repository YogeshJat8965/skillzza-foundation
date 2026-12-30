import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

// "30,000+" counts up slowly from 0 every time it comes on screen (once `start` is true) and goes back to 0
// when it leaves, so it runs again on the way back. The words around the number ("5 Lakh+", "7")
// stay as written. Reduced motion shows the final value straight away.
const parse = (value) => {
  const m = value.match(/^([\d,]+)(.*)$/);
  return m ? { n: Number(m[1].replace(/,/g, '')), comma: m[1].includes(','), rest: m[2] } : null;
};
const format = (n, comma) => (comma ? n.toLocaleString('en-IN') : String(n));

export default function CountUp({ value, start = true, duration = 2800 }) {
  const ref = useRef(null);
  const parts = parse(value);
  const [shown, setShown] = useState(() =>
    parts && !prefersReducedMotion() ? format(0, parts.comma) + parts.rest : value,
  );

  useEffect(() => {
    if (!parts || !start || prefersReducedMotion()) return undefined;
    let raf = 0;
    const zero = format(0, parts.comma) + parts.rest;
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (!entry.isIntersecting) {
          setShown(zero);
          return;
        }
        const t0 = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(1 - t, 3); // eases in gently at the end, so small numbers (5, 7) still visibly count
          setShown(format(Math.round(parts.n * eased), parts.comma) + parts.rest);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.1 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // The value never changes for a mounted number.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
