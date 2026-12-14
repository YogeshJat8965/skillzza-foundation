import { PiArrowRightBold, PiEnvelopeSimpleDuotone } from 'react-icons/pi';
import AboutSubNav from '../../components/about/AboutSubNav';
import NextPage from '../../components/about/NextPage';
import PageHero from '../../components/about/PageHero';
import PhotoReel from '../../components/about/PhotoReel';
import Petals from '../../components/brand/Petals';
import FloatingUI from '../../components/layout/FloatingUI';
import Footer from '../../components/layout/Footer';
import Photo from '../../components/ui/Photo';
import { ArrowText, Button, Eyebrow } from '../../components/ui/primitives';
import { careers } from '../../data/about/careers';
import { usePage } from '../../hooks/usePage';
import '../../components/about/about.css';
import '../../components/about/careers.css';

export default function Careers() {
  usePage(careers.meta);
  const { hero, reel, life, roles, fellow } = careers;

  return (
    <>
      <PageHero
        crumbs={['About Us', 'Careers']}
        title={hero.title}
        intro={hero.intro}
        accent="violet"
        actions={
          <>
            <Button href="#open-roles">{hero.primary}</Button>
            <Button href="#enquire" data-focus="careers" variant="outline">
              {hero.secondary}
            </Button>
          </>
        }
      >
        {/* A trainer at a student's side, framed by a violet petal. */}
        <div className="ch-visual">
          <span className="ch-petal" aria-hidden="true" />
          <figure className="ch-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 560px, 92vw" />
          </figure>
        </div>
      </PageHero>

      <div className="about-body">
        <AboutSubNav current="careers" />
        <PhotoReel {...reel} />

        <section className="life" aria-labelledby="life-title">
          <div className="container-x">
            <Eyebrow accent="violet" id="life-title">
              {life.eyebrow}
            </Eyebrow>
            <ul className="life-list">
              {life.points.map((point, i) => (
                <li key={point.title} className="life-item" data-reveal style={{ '--i': i }}>
                  <span className="life-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="life-title">{point.title}</h3>
                  <p className="life-text">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="open-roles" className="roles section-y" aria-labelledby="roles-title" tabIndex={-1}>
          <div className="container-x">
            <Eyebrow accent="violet">{roles.eyebrow}</Eyebrow>
            <h2 id="roles-title" className="roles-title">
              {roles.title}
            </h2>
            {roles.items.length > 0 ? (
              <ul className="roles-list">
                {roles.items.map((role) => (
                  <li key={role.title}>
                    <a href={role.href} className="role-row">
                      <span className="role-name">{role.title}</span>
                      <span className="role-meta">
                        {role.team} · {role.location} · {role.type}
                      </span>
                      <span className="role-apply">
                        <ArrowText>{roles.apply}</ArrowText>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="roles-empty" data-reveal>
                <PiEnvelopeSimpleDuotone className="roles-empty-icon" aria-hidden="true" />
                <p className="roles-empty-text">{roles.empty}</p>
                <Button href="#enquire" data-focus="careers" size="sm">
                  {roles.cta}
                </Button>
              </div>
            )}

            <a href="#enquire" data-focus="young-people" className="fellow" data-reveal>
              <Petals className="fellow-petals" />
              <span className="fellow-copy">
                <span className="fellow-eyebrow">{fellow.eyebrow}</span>
                <span className="fellow-title">{fellow.title}</span>
                <span className="fellow-body">{fellow.body}</span>
              </span>
              <span className="fellow-cta">
                {fellow.cta.replace(' →', '')}
                <PiArrowRightBold aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>

        <NextPage current="careers" />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
