import { PiArrowRightBold } from 'react-icons/pi';
import { nextAboutPage } from '../../data/about/pages';
import Petals from '../brand/Petals';
import Photo from '../ui/Photo';

// End-of-page card that leads to the next About page, with that page's own hero photo.
// Hidden until there is another built page to go to. Programme pages pass their own `next`.
export default function NextPage({ current, next = nextAboutPage(current) }) {
  if (!next) return null;
  return (
    <section className="container-x next-wrap" aria-label="Next page">
      <a href={next.path} className={`next-card accent-${next.accent}`} data-reveal>
        <span className="next-copy">
          <span className="next-eyebrow">Next</span>
          <span className="next-title">{next.label}</span>
          <span className="next-arrow" aria-hidden="true">
            <PiArrowRightBold />
          </span>
        </span>
        <span className={`next-photo ${next.image ? '' : 'next-photo-mark'}`}>
          {next.image ? (
            <Photo id={next.image} sizes="(min-width: 1024px) 560px, 92vw" alt="" />
          ) : (
            <Petals className="next-mark" />
          )}
        </span>
      </a>
    </section>
  );
}
