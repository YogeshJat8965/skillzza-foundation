import AboutSubNav from '../../components/about/AboutSubNav';
import NextPage from '../../components/about/NextPage';
import PageHero from '../../components/about/PageHero';
import Targets2030 from '../../components/about/Targets2030';
import Star from '../../components/brand/Star';
import FloatingUI from '../../components/layout/FloatingUI';
import Footer from '../../components/layout/Footer';
import Photo from '../../components/ui/Photo';
import { Eyebrow, SplitWords } from '../../components/ui/primitives';
import { mission2030Page } from '../../data/about/mission2030';
import { usePage } from '../../hooks/usePage';
import '../../components/about/about.css';
import '../../components/about/mission2030.css';

export default function Mission2030Page() {
  usePage(mission2030Page.meta);
  const { hero, targets, tracking, alignments } = mission2030Page;

  return (
    <>
      <PageHero crumbs={['About Us', 'Mission 2030']} title={hero.title} intro={hero.intro} accent="gold" tone="dark">
        {/* A whole school at assembly, seen from above, inside the year itself. */}
        <div className="m30h-visual">
          <span className="m30h-year" aria-hidden="true">
            2030
          </span>
          <figure className="m30h-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 420px, 80vw" />
          </figure>
          <span className="m30h-star">
            <Star className="m30h-star-svg" />
          </span>
        </div>
      </PageHero>

      <div className="about-body">
        <AboutSubNav current="mission-2030" />
        <Targets2030 {...targets} />

        <section className="m30-track section-y" aria-labelledby="track-title">
          <div className="container-x m30-track-grid">
            <div>
              <Eyebrow accent="gold">{tracking.eyebrow}</Eyebrow>
              <h2 id="track-title" className="m30-track-title" data-reveal="words">
                <SplitWords text={tracking.title} />
              </h2>
              <p className="m30-track-text" data-reveal>
                {tracking.text}
              </p>
            </div>
            <figure className="m30-track-photo img-reveal accent-gold" data-reveal="fade">
              <Photo id={tracking.image} sizes="(min-width: 1024px) 520px, 92vw" />
            </figure>
          </div>
        </section>

        <section className="m30-align" aria-labelledby="align-title">
          <div className="container-x">
            <Eyebrow accent="blue" center id="align-title">
              {alignments.eyebrow}
            </Eyebrow>
            <ul className="m30-align-list">
              {alignments.items.map((item, i) => (
                <li key={item} className="m30-align-badge" data-reveal style={{ '--i': i }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <NextPage current="mission-2030" />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
