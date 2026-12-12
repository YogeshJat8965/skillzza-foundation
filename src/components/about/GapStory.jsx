import Photo from '../ui/Photo';
import { Eyebrow, SplitWords } from '../ui/primitives';

// Three moments where young people drop out of the system. The links between them are broken and
// the photos are drained of colour; when the closing line arrives, the links join up and the
// colour comes back.
export default function GapStory({ eyebrow, title, moments, closing }) {
  return (
    <section id="the-gap" className="gap section-y" aria-labelledby="gap-title">
      <div className="container-x">
        <header className="gap-head">
          <Eyebrow accent="red">{eyebrow}</Eyebrow>
          <h2 id="gap-title" className="gap-title" data-reveal="words">
            <SplitWords text={title} />
          </h2>
        </header>

        <div className="gap-row">
          {moments.map((moment, i) => (
            <figure key={moment.image} className="gap-card" data-reveal style={{ '--i': i }}>
              <div className="gap-photo">
                <Photo id={moment.image} sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw" />
              </div>
              <figcaption className="gap-text">{moment.text}</figcaption>
              {i < moments.length - 1 && <span className="gap-link" aria-hidden="true" />}
            </figure>
          ))}
        </div>

        <p className="gap-closing" data-reveal>
          <span className="marker" data-reveal="marker">
            {closing}
          </span>
        </p>
      </div>
    </section>
  );
}
