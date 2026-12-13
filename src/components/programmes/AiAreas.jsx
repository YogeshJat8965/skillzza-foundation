import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

// The dark "lab" panel the AI for Impact pages share: the problem areas a programme works on,
// each a photo that gets scanned as it arrives, with an icon and one line.
export default function AiAreas({ id, eyebrow, title, lead, items, icons }) {
  return (
    <section id={id} className="lab section-y" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className="container-x">
        <div className="lab-panel on-dark">
          <span className="lab-grid" aria-hidden="true" />
          <div className="lab-head">
            <Eyebrow accent="gold">{eyebrow}</Eyebrow>
            <h2 id={`${id}-title`} className="lab-title">
              {title}
            </h2>
            {lead && <p className="lab-lead">{lead}</p>}
          </div>
          <ul className={`lab-tiles lab-tiles-${items.length}`}>
            {items.map((item, i) => {
              const Icon = icons[item.id];
              return (
                <li key={item.id} className="lab-tile" data-reveal style={{ '--i': i }}>
                  <figure className="lab-photo">
                    <Photo
                      id={item.image}
                      sizes={items.length === 4 ? '(min-width: 768px) 44vw, 90vw' : '(min-width: 1024px) 30vw, 90vw'}
                    />
                    <span className="lab-scan" aria-hidden="true" />
                  </figure>
                  <div className="lab-body">
                    <span className="lab-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div>
                      <h3 className="lab-tile-title">
                        <span className="lab-num" aria-hidden="true">
                          0{i + 1}
                        </span>
                        {item.title}
                      </h3>
                      <p className="lab-text">{item.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
