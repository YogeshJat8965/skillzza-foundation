import { useState } from 'react';
import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

// Four skill tracks as tall panels: the chosen one opens wide with its photo and a line about
// it, the others fold into narrow strips with their name turned on its side. Hover, focus or tap
// picks a track. On phones they stack, and the chosen one opens like an accordion.
export default function SkillTracks({ eyebrow, title, hint, items }) {
  const [open, setOpen] = useState(items[0].id);

  return (
    <section id="skill-tracks" className="tracks section-y" aria-labelledby="tracks-title" tabIndex={-1}>
      <div className="container-x">
        <div className="tracks-head">
          <div>
            <Eyebrow accent="gold">{eyebrow}</Eyebrow>
            <h2 id="tracks-title" className="tracks-title">
              {title}
            </h2>
          </div>
          <p className="tracks-hint">{hint}</p>
        </div>

        <ul className="tracks-list">
          {items.map((item, i) => {
            const isOpen = item.id === open;
            return (
              <li
                key={item.id}
                className={`track accent-${item.accent}`}
                data-open={isOpen || undefined}
                onMouseEnter={() => setOpen(item.id)}
              >
                <button
                  type="button"
                  className="track-btn"
                  aria-expanded={isOpen}
                  aria-controls={`track-${item.id}`}
                  onClick={() => setOpen(item.id)}
                  onFocus={() => setOpen(item.id)}
                >
                  <span className="track-num">0{i + 1}</span>
                  <span className="track-name">{item.name}</span>
                </button>
                <div className="track-photo" aria-hidden="true">
                  <Photo id={item.image} sizes="(min-width: 1024px) 640px, 92vw" alt="" />
                </div>
                <div id={`track-${item.id}`} className="track-body" role="region" aria-label={item.title}>
                  <h3 className="track-title">{item.title}</h3>
                  <p className="track-text">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
