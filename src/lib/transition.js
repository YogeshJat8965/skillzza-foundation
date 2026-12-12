import { prefersReducedMotion } from './motion';

// Page change: four bands in the logo's petal colours sweep up over the page, the route
// swaps underneath, and the bands carry on up and away.
const COVER_MS = 560;
const REVEAL_MS = 560;
let el = null;
let busy = false;

function overlay() {
  if (el) return el;
  el = document.createElement('div');
  el.className = 'page-wipe';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<span></span><span></span><span></span><span></span>';
  document.body.appendChild(el);
  return el;
}

export function transitionTo(swap) {
  if (busy) return;
  if (prefersReducedMotion()) {
    swap();
    return;
  }
  busy = true;
  const wipe = overlay();
  wipe.dataset.state = 'cover';
  setTimeout(() => {
    swap();
    // Two frames so the new page has painted before the bands lift.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        wipe.dataset.state = 'reveal';
        setTimeout(() => {
          delete wipe.dataset.state;
          busy = false;
        }, REVEAL_MS);
      }),
    );
  }, COVER_MS);
}
