import { useEffect, useRef } from 'react';
import { finePointer, prefersReducedMotion } from '../lib/motion';
import { scrollToId } from '../lib/scroll';
import { starBurst } from '../lib/burst';
import { transitionTo } from '../lib/transition';
import { FORM_HASHES, openForm } from '../data/forms';

// Page-wide behaviour wired once: replaying reveal-on-scroll, in-page and page-to-page links,
// button feedback, magnetic CTAs.
export function useGlobalInteractions(navigate) {
  useEffect(() => {
    // Reveals replay: an element animates in each time it enters, and resets once it has fully left.
    const show = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-in')),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    const hide = new IntersectionObserver((entries) =>
      entries.forEach((entry) => !entry.isIntersecting && entry.target.classList.remove('is-in')),
    );
    const observe = () =>
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        show.observe(el);
        hide.observe(el);
      });
    observe();
    let queued = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(observe);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      show.disconnect();
      hide.disconnect();
      mo.disconnect();
      cancelAnimationFrame(queued);
    };
  }, []);

  const navigateRef = useRef(navigate);
  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  useEffect(() => {
    const go = (to, state) => transitionTo(() => navigateRef.current(to, { state }));
    const onClick = (e) => {
      const burst = e.target.closest('[data-burst]');
      if (burst && !prefersReducedMotion()) {
        const r = burst.getBoundingClientRect();
        const fromKeyboard = e.detail === 0;
        starBurst(fromKeyboard ? r.left + r.width / 2 : e.clientX, fromKeyboard ? r.top + r.height / 2 : e.clientY);
      }
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const href = link.getAttribute('href');
      const focus = link.dataset.focus;

      // "#section": scroll to it here, or - from an inner page - open the home page at it.
      if (href.startsWith('#')) {
        e.preventDefault();
        const id = href.slice(1);
        if (!id) return;
        // "#enquire" / "#apply-scholarship" open a form, on any page; data-focus picks its topic.
        if (FORM_HASHES[id]) return openForm(FORM_HASHES[id], focus);
        if (document.getElementById(id)) scrollToId(id, { focus });
        else if (window.location.pathname !== '/') go(`/${href}`, { focus });
        return;
      }

      // Internal page links go through the router (with the page wipe) instead of a full reload.
      if (href.startsWith('/') && !href.startsWith('//')) {
        e.preventDefault();
        const url = new URL(href, window.location.origin);
        if (url.pathname === window.location.pathname) {
          scrollToId(url.hash ? url.hash.slice(1) : 'top', { focus });
          return;
        }
        go(url.pathname + url.hash, { focus });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!finePointer() || prefersReducedMotion()) return;
    let current = null;
    const reset = (el) => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };
    const onMove = (e) => {
      const el = e.target.closest?.('[data-magnetic]');
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - (r.left + r.width / 2)) * 0.22).toFixed(1)}px`);
      el.style.setProperty('--my', `${((e.clientY - (r.top + r.height / 2)) * 0.32).toFixed(1)}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}
