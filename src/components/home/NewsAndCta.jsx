import { useState } from 'react';
import { PiArrowLeftBold, PiArrowRightBold } from 'react-icons/pi';
import { cta, news } from '../../data/home';
import { useTicker } from '../../hooks/useTicker';
import { prefersReducedMotion } from '../../lib/motion';
import { photoRatio } from '../../lib/photoRatio';
import Photo from '../ui/Photo';
import { ArrowLink, Button, Eyebrow, SplitWords } from '../ui/primitives';
import images from '../../data/images.generated.json';
import NewsLightbox from './NewsLightbox';

// Every photo gets the same 4:3 frame. Most are 4:3, so they fill it exactly; one of another
// shape is shown whole inside it, over a blurred copy of itself, so nothing is ever cropped.
const CAPTION_AFTER = 7;
const isFrameShape = (id) => Math.abs(images[id].width / images[id].height - 4 / 3) < 0.02;

function NewsPhoto({ id, i, copy, onOpen }) {
  const fits = isFrameShape(id);
  return (
    <button
      type="button"
      className={`nw-item nw-photo${fits ? '' : ' nw-photo-fit'}`}
      onClick={() => onOpen(i)}
      tabIndex={copy ? -1 : undefined}
      aria-label={copy ? undefined : `Open photo ${i + 1} of ${news.photos.length}`}
    >
      {!fits && <Photo id={id} sizes="200px" alt="" className="nw-photo-blur" />}
      <Photo id={id} sizes="(min-width: 768px) 520px, 80vw" alt={copy ? '' : undefined} />
    </button>
  );
}

function Caption() {
  return (
    <div className="nw-item nw-caption">
      <p className="nw-caption-kicker">{news.caption.kicker}</p>
      <p className="nw-caption-lines">
        {news.caption.lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
    </div>
  );
}

function Strip({ copy, onOpen }) {
  return (
    <div className="nw-group" aria-hidden={copy || undefined}>
      {news.photos.map((id, i) => [
        i === CAPTION_AFTER && <Caption key="caption" />,
        <NewsPhoto key={id} id={id} i={i} copy={copy} onOpen={onOpen} />,
      ])}
    </div>
  );
}

// "News & recognition": a strip of field photos that drifts right to left on its own, can be
// dragged or stepped with the arrows, and opens any photo full screen on a click, then the closing call to action over a full-bleed photo that zooms out.
export default function NewsAndCta() {
  const { viewportRef, trackRef, nudge } = useTicker({ speed: 38, still: prefersReducedMotion() });
  const n = news.inTheNews;
  const [shown, setShown] = useState(null);

  return (
    <>
      <section id={news.id} className="nw" aria-labelledby="news-title">
        <div className="container-x nw-head">
          <div>
            <Eyebrow accent="red">{news.eyebrow}</Eyebrow>
            <h2 id="news-title" className="nw-title" data-reveal="words">
              <SplitWords text={news.title} />
            </h2>
          </div>
          <p className="nw-body" data-reveal style={{ '--i': 1 }}>
            {news.body}
          </p>
        </div>

        <div ref={viewportRef} className="ticker nw-ticker" role="region" aria-label={news.eyebrow}>
          <div ref={trackRef} className="ticker-track">
            <Strip onOpen={setShown} />
            <Strip copy onOpen={setShown} />
          </div>
        </div>

        <div className="container-x nw-foot">
          <div className="nw-foot-copy">
            <p className="eyebrow">{n.eyebrow}</p>
            <h3 className="nw-foot-title" data-reveal>
              {n.title}
            </h3>
          </div>
          <div className="nw-foot-side">
            <p data-reveal style={{ '--i': 1 }}>
              {n.body}
            </p>
            <div className="nw-foot-actions">
              <ArrowLink href={n.link.href}>{`${n.link.label} →`}</ArrowLink>
              <div className="nw-arrows">
                <button type="button" className="nw-arrow" aria-label="Previous photo" onClick={() => nudge(-1)}>
                  <PiArrowLeftBold aria-hidden="true" />
                </button>
                <button type="button" className="nw-arrow" aria-label="Next photo" onClick={() => nudge(1)}>
                  <PiArrowRightBold aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <NewsLightbox photos={news.photos} index={shown} onChange={setShown} onClose={() => setShown(null)} />
      </section>

      <section id={cta.id} className="ct" aria-labelledby="cta-title">
        <div className="ct-media" style={{ aspectRatio: photoRatio(cta.photo) }}>
          <Photo id={cta.photo} sizes="100vw" />
        </div>
        <div className="container-x ct-inner">
          <h2 id="cta-title" className="ct-title" data-reveal="words">
            <SplitWords text={cta.title} />
          </h2>
          <p className="ct-body" data-reveal style={{ '--i': 2 }}>
            {cta.body}
          </p>
          <div className="ct-actions" data-reveal style={{ '--i': 3 }}>
            <Button href={cta.link.href} data-focus={cta.link.focus}>
              {`${cta.link.label} →`}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
