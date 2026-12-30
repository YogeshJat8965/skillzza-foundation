import Petals from '../../components/brand/Petals';
import HerPath from '../../components/programmes/HerPath';
import ProgrammePage from '../../components/programmes/ProgrammePage';
import Photo from '../../components/ui/Photo';
import { Button, Eyebrow, Odometer } from '../../components/ui/primitives';
import { padhoAage } from '../../data/programmes/education';
import '../../components/programmes/education.css';

export default function PadhoAage() {
  const { meta, hero, goal, path, scholarship, sponsor } = padhoAage;

  return (
    <ProgrammePage
      id="padho-aage"
      meta={meta}
      hero={hero}
      goal={goal}
      actions={
        <>
          <Button href="#scholarship">{hero.primary}</Button>
          <Button href="#sponsor" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // A girl reading, under an arch of violet - the shape of the logo's petal.
        <div className="pah">
          <span className="pah-arch" aria-hidden="true" />
          <figure className="pah-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 520px, 88vw" />
          </figure>
          <span className="pah-note">{hero.note}</span>
        </div>
      }
      closing={
        <section id="sponsor" className="container-x pband-wrap" aria-labelledby="sponsor-title" tabIndex={-1}>
          <div className="pband pband-violet on-dark" data-reveal>
            <Petals className="pband-petals" />
            <div className="pband-copy">
              <h2 id="sponsor-title" className="pband-title">
                {sponsor.title}
              </h2>
              <p className="pband-text">{sponsor.body}</p>
            </div>
            <Button href="/enquiry" data-focus="donate" variant="light" burst>
              {sponsor.cta}
            </Button>
          </div>
        </section>
      }
    >
      <HerPath {...path} />

      <section id="scholarship" className="schol section-y" aria-labelledby="schol-title" tabIndex={-1}>
        <div className="container-x schol-grid">
          <div className="schol-copy" data-reveal>
            <Eyebrow accent="violet" id="schol-title">
              {scholarship.eyebrow}
            </Eyebrow>
            <p className="schol-figure">
              <span className="schol-prefix">{scholarship.prefix}</span>
              <Odometer value={`${scholarship.value}${scholarship.unit}`} className="schol-num" />
            </p>
            <p className="schol-text">{scholarship.text}</p>
            <Button href="#apply-scholarship" burst>
              {scholarship.cta}
            </Button>
          </div>
          <figure className="schol-photo img-reveal" data-reveal>
            <Photo id={scholarship.image} sizes="(min-width: 1024px) 420px, 80vw" />
          </figure>
        </div>
      </section>
    </ProgrammePage>
  );
}
