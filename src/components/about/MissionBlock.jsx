import { focusAreas } from '../../data/about/focusAreas';
import { aboutHref } from '../../data/about/pages';
import Photo from '../ui/Photo';
import { Eyebrow, RichText } from '../ui/primitives';

// One mission sentence, the five focus areas as chips (each opens that area on Our Story), and a
// tall photo of women in class.
export default function MissionBlock({ eyebrow, text, areasLabel, image }) {
  const storyHref = `${aboutHref('our-story')}#focus-areas`;
  return (
    <section className="mission-block section-y" aria-labelledby="mission-title">
      <div className="container-x mission-grid">
        <div className="mission-copy">
          <Eyebrow accent="blue">{eyebrow}</Eyebrow>
          <h2 id="mission-title" className="mission-text" data-reveal>
            <RichText parts={text} />
          </h2>

          <p className="mission-areas-label" data-reveal style={{ '--i': 1 }}>
            {areasLabel}
          </p>
          <ul className="mission-chips">
            {focusAreas.map((area, i) => {
              const Icon = area.icon;
              return (
                <li key={area.id} data-reveal style={{ '--i': i + 2 }}>
                  <a href={storyHref} data-focus={area.id} className={`mission-chip accent-${area.accent}`}>
                    <Icon aria-hidden="true" />
                    {area.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <figure className="mission-photo img-reveal accent-blue" data-reveal="fade">
          <Photo id={image} sizes="(min-width: 1024px) 460px, 92vw" />
        </figure>
      </div>
    </section>
  );
}
