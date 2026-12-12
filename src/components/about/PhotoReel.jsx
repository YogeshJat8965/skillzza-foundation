import { useEffect, useRef, useState } from 'react';
import Photo from '../ui/Photo';
import { Eyebrow, SplitWords } from '../ui/primitives';

// A strip of workplace photos in mixed widths. Touch swipes it (with snap), a mouse can drag it,
// and keyboard users can focus it and use the arrow keys. A thin bar shows how far along you are.
export default function PhotoReel({ eyebrow, title, hint, photos }) {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      setProgress(max > 0 ? track.scrollLeft / max : 0);
    };
    update();
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      track.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
    setDragging(true);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <section className="reel section-y" aria-labelledby="reel-title">
      <div className="container-x reel-head">
        <div>
          <Eyebrow accent="violet">{eyebrow}</Eyebrow>
          <h2 id="reel-title" className="reel-title" data-reveal="words">
            <SplitWords text={title} />
          </h2>
        </div>
        <p className="reel-hint" aria-hidden="true">
          <span className="reel-hint-icon" />
          {hint}
        </p>
      </div>

      <ul
        ref={trackRef}
        className="reel-track"
        data-dragging={dragging || undefined}
        tabIndex={0}
        aria-labelledby="reel-title"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onDragStart={(e) => e.preventDefault()}
      >
        {photos.map((photo, i) => (
          <li key={photo.image} className="reel-item" data-reveal style={{ '--i': i }}>
            <figure className="reel-figure">
              <Photo id={photo.image} sizes="(min-width: 1024px) 520px, 78vw" />
              <figcaption className="reel-caption">{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="container-x">
        <div className="reel-bar" aria-hidden="true">
          <span style={{ '--p': progress }} />
        </div>
      </div>
    </section>
  );
}
