import { government } from '../../data/home';
import Photo from '../ui/Photo';
import { photoRatio } from '../../lib/photoRatio';
import { SplitWords } from '../ui/primitives';

// Navy band. Top row: "Scale the impact." and the MoU states beside the whole classroom
// photo (its own shape, fading into the navy on the left). Bottom row: "Working together"
// and its three points on a panel.
export default function GovernmentBand() {
  const [first, second] = government.states;
  return (
    <section id={government.id} className="gv on-dark" aria-labelledby="government-title">
      <div className="gv-top">
        <div className="gv-bg" style={{ '--ratio': photoRatio(government.photo) }}>
          <Photo id={government.photo} sizes="(min-width: 1024px) 60vw, 100vw" />
        </div>
        <div className="container-x gv-lead-wrap">
          <div className="gv-lead">
            <p className="eyebrow gv-eyebrow">{government.eyebrow}</p>
            <h2 id="government-title" className="gv-title" data-reveal="words">
              <span className="gv-title-line">
                <SplitWords text={government.title[0]} />
              </span>{' '}
              <span className="gv-title-line gv-title-accent">
                <SplitWords text={government.title[1]} start={1} />
              </span>
            </h2>
            <p className="gv-body" data-reveal style={{ '--i': 1 }}>
              {government.body}
            </p>
            <p className="gv-states" data-reveal style={{ '--i': 2 }}>
              <span>{first}</span> · <span>{second}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="container-x gv-bottom">
        <div className="gv-panel">
          <div className="gv-work">
            <p className="eyebrow gv-eyebrow" data-reveal>
              {government.subEyebrow}
            </p>
            <h3 className="gv-sub-title" data-reveal style={{ '--i': 1 }}>
              {government.subTitle}
            </h3>
            <p className="gv-sub-body" data-reveal style={{ '--i': 2 }}>
              {government.subBody}
            </p>
          </div>

          <ul className="gv-points">
            {government.points.map((p, i) => (
              <li key={p.title} className="gv-point" data-reveal style={{ '--i': i + 3 }}>
                <span className="gv-point-title">{p.title}</span>
                <span className="gv-point-text">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
