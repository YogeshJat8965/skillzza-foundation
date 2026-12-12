import { useEffect } from 'react';
import { ScrollTrigger } from '../lib/motion';

const setMeta = (name, content) => {
  const tag = document.querySelector(`meta[name="${name}"]`);
  if (tag && content) tag.setAttribute('content', content);
};

// Per-page document title and description, plus a ScrollTrigger re-measure once the new page
// (and its late-arriving fonts and images) have settled.
export function usePage({ title, description }) {
  useEffect(() => {
    document.title = title;
    setMeta('description', description);
  }, [title, description]);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', refresh);
    };
  }, []);
}
