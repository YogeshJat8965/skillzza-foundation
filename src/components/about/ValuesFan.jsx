import Photo from '../ui/Photo';
import { Eyebrow, SplitWords } from '../ui/primitives';

// Five values as photo cards. On wide screens they arrive stacked like a hand of cards and deal
// out into a row; tablets get a 2 + 3 grid and phones a swipeable row.
export default function ValuesFan({ eyebrow, title, items }) {
  const mid = (items.length - 1) / 2;
  return (
    <section className="values section-y" aria-labelledby="values-title">
      <div className="container-x">
        <header className="values-head">
          <Eyebrow accent="red" center>
            {eyebrow}
          </Eyebrow>
          <h2 id="values-title" className="values-title" data-reveal="words">
            <SplitWords text={title} />
          </h2>
        </header>

        <ol className="values-fan" data-reveal="fan" tabIndex={0} aria-labelledby="values-title">
          {items.map((value, i) => (
            <li
              key={value.title}
              className={`value-card accent-${value.accent}`}
              style={{ '--i': i, '--off': i - mid }}
            >
              <div className="value-photo">
                <Photo id={value.image} sizes="(min-width: 1024px) 240px, (min-width: 640px) 46vw, 80vw" />
              </div>
              <div className="value-body">
                <span className="value-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-text">{value.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
