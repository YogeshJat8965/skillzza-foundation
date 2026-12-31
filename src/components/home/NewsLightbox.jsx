import { useEffect, useRef } from 'react';
import { PiArrowLeftBold, PiArrowRightBold, PiXBold } from 'react-icons/pi';
import images from '../../data/images.generated.json';
import { startScroll, stopScroll } from '../../lib/scroll';

// Full-screen view of one strip photo, whole (contain), with previous / next, arrow keys,
// a swipe on phones, Esc or a tap outside to close.
export default function NewsLightbox({ photos, index, onChange, onClose }) {
  const ref = useRef(null);
  const open = index !== null;
  const id = open ? photos[index] : null;
  const img = id ? images[id] : null;

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) {
      d.showModal();
      stopScroll();
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, photos.length, onChange]);

  const step = (dir) => onChange((index + dir + photos.length) % photos.length);

  // swipe left / right on touch screens
  const touch = useRef(null);
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current === null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label="Photo viewer"
      onClose={() => {
        startScroll();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      data-lenis-prevent
    >
      {img && (
        <figure className="lb-figure" key={id}>
          <img
            className="lb-img"
            src={`/images/${id}-${img.widths.at(-1)}.webp`}
            srcSet={img.widths.map((w) => `/images/${id}-${w}.webp ${w}w`).join(', ')}
            sizes="92vw"
            width={img.width}
            height={img.height}
            alt={img.alt}
            style={{ backgroundImage: `url(${img.lqip})` }}
          />
          <figcaption className="lb-count">
            {index + 1} / {photos.length}
          </figcaption>
        </figure>
      )}
      <button type="button" className="lb-btn lb-close" aria-label="Close" onClick={() => ref.current.close()}>
        <PiXBold aria-hidden="true" />
      </button>
      <button type="button" className="lb-btn lb-prev" aria-label="Previous photo" onClick={() => step(-1)}>
        <PiArrowLeftBold aria-hidden="true" />
      </button>
      <button type="button" className="lb-btn lb-next" aria-label="Next photo" onClick={() => step(1)}>
        <PiArrowRightBold aria-hidden="true" />
      </button>
    </dialog>
  );
}
