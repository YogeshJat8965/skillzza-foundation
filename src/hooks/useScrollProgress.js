import { useEffect } from 'react';

// Writes how far the element has travelled past a line on the screen (0 → 1) to its `--p`
// custom property, so CSS can draw a track or move a marker with the scroll.
// `start` is where the line sits, as a fraction of the viewport height from the top.
export function useScrollProgress(ref, { start = 0.62, onChange } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * start - r.top) / r.height));
      el.style.setProperty('--p', p.toFixed(4));
      onChange?.(p);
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
    // onChange is expected to be a state setter (stable).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, start]);
}
