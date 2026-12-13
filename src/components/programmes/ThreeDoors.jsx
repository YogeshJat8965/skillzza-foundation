import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

// "Three doors": arched red doors that swing open as they come into view, one after another,
// each showing the path behind it.
export default function ThreeDoors({ eyebrow, title, items }) {
  return (
    <section id="paths" className="doors section-y" aria-labelledby="doors-title" tabIndex={-1}>
      <div className="container-x">
        <div className="doors-head">
          <Eyebrow accent="red">{eyebrow}</Eyebrow>
          <h2 id="doors-title" className="doors-title">
            {title}
          </h2>
        </div>

        <ol className="doors-list">
          {items.map((item, i) => (
            <li key={item.title} className="door" data-reveal style={{ '--i': i }}>
              <div className="door-frame">
                <figure className="door-photo">
                  <Photo id={item.image} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 86vw" />
                </figure>
                <span className="door-leaf" aria-hidden="true">
                  <span className="door-panel" />
                  <span className="door-panel" />
                  <span className="door-knob" />
                </span>
              </div>
              <h3 className="door-title">
                <span className="door-num" aria-hidden="true">
                  0{i + 1}
                </span>
                {item.title}
              </h3>
              <p className="door-text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
