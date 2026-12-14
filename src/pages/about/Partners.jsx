import { PiChartLineUpDuotone, PiHandshakeDuotone, PiTargetDuotone } from 'react-icons/pi';
import AboutSubNav from '../../components/about/AboutSubNav';
import NextPage from '../../components/about/NextPage';
import PageHero from '../../components/about/PageHero';
import PartnerRing from '../../components/about/PartnerRing';
import Star from '../../components/brand/Star';
import FloatingUI from '../../components/layout/FloatingUI';
import Footer from '../../components/layout/Footer';
import Photo from '../../components/ui/Photo';
import { ArrowText, Button, Eyebrow, SplitWords } from '../../components/ui/primitives';
import { partnersPage } from '../../data/about/partners';
import { usePage } from '../../hooks/usePage';
import '../../components/about/about.css';
import '../../components/about/partners.css';

const GET_ICONS = [PiTargetDuotone, PiChartLineUpDuotone, PiHandshakeDuotone];

export default function Partners() {
  usePage(partnersPage.meta);
  const { hero, types, gets, ways } = partnersPage;

  return (
    <>
      <PageHero crumbs={['About Us', 'Our Partners']} title={hero.title} intro={hero.intro} accent="orange">
        {/* Planning a programme together, on a block of the brand's warm colours. */}
        <div className="ph-visual">
          <figure className="ph-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 600px, 92vw" />
          </figure>
        </div>
      </PageHero>

      <div className="about-body">
        <AboutSubNav current="partners" />
        <PartnerRing {...types} />

        <section className="pg on-dark" aria-labelledby="pg-title">
          <Star className="pg-star" />
          <div className="container-x">
            <Eyebrow accent="gold" id="pg-title">
              {gets.eyebrow}
            </Eyebrow>
            <ul className="pg-list">
              {gets.items.map((g, i) => {
                const Icon = GET_ICONS[i];
                return (
                  <li key={g.title} className="pg-item" data-reveal style={{ '--i': i }}>
                    <Icon className="pg-icon" aria-hidden="true" />
                    <h3 className="pg-title">{g.title}</h3>
                    <p className="pg-text">{g.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="pw section-y" aria-labelledby="pw-title">
          <div className="container-x">
            <Eyebrow accent="red">{ways.eyebrow}</Eyebrow>
            <h2 id="pw-title" className="pw-title" data-reveal="words">
              <SplitWords text={ways.title} />
            </h2>
            <ul className="pw-grid">
              {ways.items.map((item, i) => (
                <li key={item.id} className={`pw-card accent-${item.accent}`} data-reveal style={{ '--i': i }}>
                  <p className="pw-audience">{item.audience}</p>
                  <h3 className="pw-card-title">{item.title}</h3>
                  <p className="pw-text">{item.body}</p>
                  <a href="#enquire" data-focus={item.id} className="link-arrow pw-link">
                    <ArrowText>{item.cta}</ArrowText>
                  </a>
                </li>
              ))}
            </ul>
            <div className="pw-cta" data-reveal>
              <Button href="#enquire" data-focus="csr" magnetic sparkle>
                {ways.cta}
              </Button>
            </div>
          </div>
        </section>

        <NextPage current="partners" />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
