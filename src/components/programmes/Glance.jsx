import { isPlaceholder } from '../../data/facts';
import { Eyebrow } from '../ui/primitives';

// Key facts about a fellowship. Values still in [brackets] are waiting for the real details and
// are marked as such, so nobody mistakes them for final copy.
export default function Glance({ eyebrow, items, accent = 'violet' }) {
  return (
    <section className="container-x glance-wrap" aria-labelledby="glance-title">
      <div className="glance" data-reveal>
        <Eyebrow accent={accent} id="glance-title">
          {eyebrow}
        </Eyebrow>
        <dl className="glance-list">
          {items.map((item, i) => (
            <div key={item.label} className="glance-item" style={{ '--i': i }}>
              <dt className="glance-label">{item.label}</dt>
              <dd className={`glance-value ${isPlaceholder(item.value) ? 'is-pending' : ''}`}>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
