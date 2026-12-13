import { PiChartLineUpDuotone, PiDeviceMobileDuotone, PiMegaphoneDuotone } from 'react-icons/pi';
import ProgrammePage from '../../components/programmes/ProgrammePage';
import ThreeDoors from '../../components/programmes/ThreeDoors';
import Photo from '../../components/ui/Photo';
import { Button, Eyebrow } from '../../components/ui/primitives';
import { herRisePage } from '../../data/programmes/careers';
import '../../components/programmes/careers.css';

const SKILL_ICONS = {
  digital: PiDeviceMobileDuotone,
  financial: PiChartLineUpDuotone,
  leadership: PiMegaphoneDuotone,
};

export default function HerRise() {
  const { meta, hero, goal, skills, doors, places } = herRisePage;

  return (
    <ProgrammePage
      id="her-rise"
      meta={meta}
      hero={hero}
      goal={goal}
      actions={
        <>
          <Button href="#get-involved">{hero.primary}</Button>
          <Button href="#paths" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // A sun rising behind her, and the three skills climbing beside the photo.
        <div className="hrh">
          <span className="hrh-sun" aria-hidden="true" />
          <figure className="hrh-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 400px, 70vw" />
          </figure>
          <ul className="hrh-steps" aria-hidden="true">
            {skills.items.map((skill, i) => (
              <li key={skill.id} style={{ '--i': i }}>
                {skill.title}
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <section className="hskills" aria-labelledby="hskills-title">
        <div className="container-x">
          <Eyebrow accent="red" id="hskills-title">
            {skills.eyebrow}
          </Eyebrow>
          <ul className="hskills-list">
            {skills.items.map((skill, i) => {
              const Icon = SKILL_ICONS[skill.id];
              return (
                <li key={skill.id} className="hskill" data-reveal style={{ '--i': i }}>
                  <span className="hskill-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="hskill-title">{skill.title} skills</h3>
                  <p className="hskill-text">{skill.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ThreeDoors {...doors} />

      <section className="places" aria-labelledby="places-title">
        <div className="container-x">
          <h2 id="places-title" className="places-line" data-reveal>
            {places.line}
          </h2>
          <p className="places-note" data-reveal>
            {places.note}
          </p>
          <ul className="places-pair">
            {places.items.map((item, i) => (
              <li key={item.label} className="place" data-reveal style={{ '--i': i }}>
                <figure className="place-photo">
                  <Photo id={item.image} sizes="(min-width: 768px) 46vw, 46vw" />
                </figure>
                <span className="place-label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ProgrammePage>
  );
}
