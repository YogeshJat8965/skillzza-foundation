import { PiArrowLeftBold, PiArrowRightBold } from 'react-icons/pi';
import { cta, news } from '../../data/home';
import { useTicker } from '../../hooks/useTicker';
import { prefersReducedMotion } from '../../lib/motion';
import { photoRatio } from '../../lib/photoRatio';
import Photo from '../ui/Photo';
import { ArrowLink, Button, Eyebrow, SplitWords } from '../ui/primitives';

// Photo heights vary along the strip, so it reads as a gallery rather than a row of identical
// cards; each photo keeps its own shape, so none is cropped.
const SIZES = ['tall', 'wide', 'square', 'wide'];

function Strip({ copy }) {
  return (
    <div className="nw-group" aria-hidden={copy || undefined}>
      {news.photos.map((id, i) => (
        <figure key={id} className={`nw-item nw-${SIZES[i]}`} style={{ aspectRatio: photoRatio(id) }}>
          <Photo id={id} sizes="(min-width: 768px) 480px, 70vw" alt={copy ? '' : undefined} />
        </figure>
      ))}
      <div className="nw-item nw-caption">
        <p className="nw-caption-kicker">{news.caption.kicker}</p>
        <p className="nw-caption-lines">
          {news.caption.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
    </div>
  );
}

// "News & recognition": a gallery strip that drifts on its own and can be dragged or stepped
// with the arrows, then the closing call to action over a full-bleed photo that zooms out.
export default function NewsAndCta() {
  const { viewportRef, trackRef, nudge } = useTicker({ speed: 38, still: prefersReducedMotion() });
  const n = news.inTheNews;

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
            <Strip />
            <Strip copy />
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
