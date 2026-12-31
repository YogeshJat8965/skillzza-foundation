import { higherEd } from '../../data/home';
import HeVideo from './HeVideo';
import { ArrowLink, Eyebrow, SplitWords } from '../ui/primitives';

// Bars on the Talent Twin card are decoration only (no numbers, no made-up results).
const BARS = [0.82, 0.64, 0.74, 0.56];

// Campus video with the Talent Twin card under it (over its bottom edge on phones), beside the
// higher-education story and its five bootcamp topics.
export default function HigherEd() {
  const { talentTwin: tt } = higherEd;

  return (
    <section id={higherEd.id} className="he" aria-labelledby="higher-education-title">
      <div className="container-x he-grid">
        <div className="he-copy">
          <Eyebrow accent="violet">{higherEd.eyebrow}</Eyebrow>
          <h2 id="higher-education-title" className="he-title" data-reveal="words">
            <SplitWords text={higherEd.title[0]} />{' '}
            <span className="he-title-soft">
              <SplitWords text={higherEd.title[1]} start={4} />
            </span>
          </h2>
          <p className="he-body" data-reveal style={{ '--i': 1 }}>
            {higherEd.body}
          </p>
          <ul className="he-topics">
            {higherEd.topics.map((t, i) => (
              <li key={t} className="he-topic" data-reveal style={{ '--i': i + 2 }}>
                {t}
              </li>
            ))}
          </ul>
          <ArrowLink href={higherEd.link.href} data-focus={higherEd.link.focus} className="he-link">
            {`${higherEd.link.label} →`}
          </ArrowLink>
        </div>

        <div className="he-visual">
          <figure className="he-photo" data-reveal="clip">
            <HeVideo src={higherEd.video.src} poster={higherEd.video.poster} ratio="16 / 9" />
          </figure>

          <div className="he-card-wrap" data-reveal style={{ '--i': 2 }}>
            <article className="he-card" aria-labelledby="talent-twin-title">
              <p className="he-card-kicker">{tt.eyebrow}</p>
              <h3 id="talent-twin-title" className="he-card-title">
                {tt.title}
              </h3>
              <p className="he-card-lead">{tt.lead}</p>
              <p className="he-card-body">{tt.body}</p>
              <ul className="he-card-features">
                {tt.features.map((f, i) => (
                  <li key={f} style={{ '--w': BARS[i], '--i': i }}>
                    <span>{f}</span>
                    <span className="he-card-bar" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
