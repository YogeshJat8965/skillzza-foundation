import { PiQuotesFill } from 'react-icons/pi';
import AboutSubNav from '../../components/about/AboutSubNav';
import NextPage from '../../components/about/NextPage';
import PageHero from '../../components/about/PageHero';
import Petals from '../../components/brand/Petals';
import Star from '../../components/brand/Star';
import FloatingUI from '../../components/layout/FloatingUI';
import Footer from '../../components/layout/Footer';
import Photo from '../../components/ui/Photo';
import { Eyebrow, SplitWords } from '../../components/ui/primitives';
import { leadership } from '../../data/about/leadership';
import { usePage } from '../../hooks/usePage';
import '../../components/about/about.css';
import '../../components/about/leadership.css';

const ACCENTS = ['red', 'blue', 'orange', 'violet'];

// A headshot, or - until the real one arrives - the logo's petals on a brand gradient.
// Never a stock face.
function Portrait({ person, accent, sizes }) {
  return (
    <div className={`lp-portrait accent-${accent}`}>
      {person.image ? (
        <Photo id={person.image} sizes={sizes} alt={person.name} />
      ) : (
        <Petals className="lp-portrait-mark" />
      )}
    </div>
  );
}

function People({ id, eyebrow, title, people, small }) {
  return (
    <section className={`lp-group section-y ${small ? 'lp-group-small' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <Eyebrow accent="red">{eyebrow}</Eyebrow>
        <h2 id={`${id}-title`} className="lp-title" data-reveal="words">
          <SplitWords text={title} />
        </h2>
        <ul className="lp-grid">
          {people.map((person, i) => (
            <li key={i} className="lp-card" data-reveal style={{ '--i': i }}>
              <Portrait person={person} accent={ACCENTS[(i + (small ? 2 : 0)) % ACCENTS.length]} sizes="280px" />
              <p className="lp-name">{person.name}</p>
              <p className="lp-role">{person.role}</p>
              <p className="lp-bio">{person.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Leadership() {
  usePage(leadership.meta);
  const { hero, founder, team, board, governance } = leadership;

  return (
    <>
      <PageHero crumbs={['About Us', 'Leadership & Board']} title={hero.title} intro={hero.intro} accent="navy">
        {/* Four petal tiles in the logo's colours: the shape every portrait on this page takes. */}
        <div className="lh-mosaic" aria-hidden="true">
          {ACCENTS.map((accent, i) => (
            <span key={accent} className={`lh-tile accent-${accent}`} style={{ '--i': i }}>
              <Petals className="lh-tile-mark" />
            </span>
          ))}
          <span className="lh-star">
            <Star className="lh-star-svg" />
          </span>
        </div>
      </PageHero>

      <div className="about-body">
        <AboutSubNav current="leadership" />

        <section className="lf section-y" aria-labelledby="founder-title">
          <div className="container-x lf-grid">
            <div className="lf-photo" data-reveal>
              <Portrait person={{ name: founder.name }} accent="violet" sizes="(min-width: 1024px) 420px, 80vw" />
            </div>
            <figure className="lf-note">
              <Eyebrow accent="violet" id="founder-title">
                {founder.eyebrow}
              </Eyebrow>
              <PiQuotesFill className="lf-mark" aria-hidden="true" />
              <blockquote className="lf-quote" data-reveal>
                <p>{founder.quote}</p>
              </blockquote>
              <figcaption className="lf-by" data-reveal style={{ '--i': 2 }}>
                <span className="lf-name">{founder.name}</span>
                <span className="lf-role">{founder.role}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <People id="team" {...team} />
        <People id="board" {...board} small />

        <section className="container-x lg" aria-labelledby="gov-title">
          <div className="lg-strip on-dark" data-reveal>
            <Eyebrow accent="gold" id="gov-title">
              {governance.eyebrow}
            </Eyebrow>
            <ul className="lg-links">
              {governance.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="lg-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <NextPage current="leadership" />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
