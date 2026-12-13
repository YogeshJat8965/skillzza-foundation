import { PiSealCheckDuotone } from 'react-icons/pi';
import ProgrammePage from '../../components/programmes/ProgrammePage';
import SkillTracks from '../../components/programmes/SkillTracks';
import Photo from '../../components/ui/Photo';
import { Button, Eyebrow } from '../../components/ui/primitives';
import { skillupBharat } from '../../data/programmes/education';
import '../../components/programmes/education.css';

export default function SkillupBharat() {
  const { meta, hero, goal, tracks, certificate } = skillupBharat;

  return (
    <ProgrammePage
      id="skillup-bharat"
      meta={meta}
      hero={hero}
      goal={goal}
      actions={
        <>
          <Button href="#get-involved">{hero.primary}</Button>
          <Button href="#skill-tracks" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // Who it's for: three photo cards dealt into a fan, each with its own label.
        <ul className="suh" aria-label="Who it's for">
          {hero.people.map((person, i) => (
            <li key={person.label} className="suh-card" style={{ '--i': i }}>
              <figure className="suh-photo">
                <Photo id={person.image} priority={i === 1} sizes="(min-width: 1024px) 240px, 40vw" />
              </figure>
              <span className="suh-label">{person.label}</span>
            </li>
          ))}
        </ul>
      }
    >
      <SkillTracks {...tracks} />

      <section className="cert section-y" aria-labelledby="cert-title">
        <div className="container-x">
          <div className="cert-card" data-reveal>
            <div className="cert-seal" aria-hidden="true">
              <svg viewBox="0 0 200 200" className="cert-ring">
                <defs>
                  <path id="cert-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
                </defs>
                <text>
                  <textPath href="#cert-circle" textLength="462" lengthAdjust="spacing">
                    {certificate.seal}
                  </textPath>
                </text>
              </svg>
              <PiSealCheckDuotone className="cert-icon" />
            </div>
            <div className="cert-copy">
              <Eyebrow accent="gold">{certificate.eyebrow}</Eyebrow>
              <h2 id="cert-title" className="cert-title">
                {certificate.title}
              </h2>
              <p className="cert-text">{certificate.text}</p>
              <p className="cert-issuer">{certificate.issuer}</p>
            </div>
          </div>
        </div>
      </section>
    </ProgrammePage>
  );
}
