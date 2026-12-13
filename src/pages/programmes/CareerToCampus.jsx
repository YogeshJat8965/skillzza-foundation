import { PiBuildingsDuotone, PiGraduationCapDuotone } from 'react-icons/pi';
import CampusMap from '../../components/programmes/CampusMap';
import ProgrammePage from '../../components/programmes/ProgrammePage';
import Photo from '../../components/ui/Photo';
import { Button, Eyebrow } from '../../components/ui/primitives';
import { careerToCampus } from '../../data/programmes/careers';
import '../../components/programmes/careers.css';

export default function CareerToCampus() {
  const { meta, hero, goal, map, where } = careerToCampus;

  return (
    <ProgrammePage
      id="career-to-campus"
      meta={meta}
      hero={hero}
      goal={goal}
      actions={
        <>
          <Button href="#get-involved">{hero.primary}</Button>
          <Button href="#campus-map" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // An industry talk on campus, with the route the careers take: from industry to the campus.
        <div className="cch">
          <span className="cch-blob" aria-hidden="true" />
          <figure className="cch-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 560px, 88vw" />
          </figure>
          <p className="cch-route">
            <span className="cch-end">
              <PiBuildingsDuotone aria-hidden="true" />
              {hero.route.from}
            </span>
            <span className="cch-line" aria-hidden="true">
              <span className="cch-dot" />
            </span>
            <span className="cch-end cch-end-to">
              <PiGraduationCapDuotone aria-hidden="true" />
              {hero.route.to}
            </span>
          </p>
        </div>
      }
    >
      <CampusMap {...map} />

      <section className="where section-y" aria-labelledby="where-title">
        <div className="container-x">
          <div className="where-head">
            <Eyebrow accent="orange">{where.eyebrow}</Eyebrow>
            <h2 id="where-title" className="where-title">
              {where.title.before}
              <span className="marker" data-reveal="marker">
                {where.title.mark}
              </span>
            </h2>
            <p className="where-text">{where.text}</p>
          </div>
          {/* Scrolls sideways on phones, so it takes keyboard focus there. */}
          <ul className="where-list" tabIndex={0} aria-label={where.eyebrow}>
            {where.items.map((item, i) => (
              <li key={item.label} className="where-card" data-reveal style={{ '--i': i }}>
                <figure className="where-photo">
                  <Photo id={item.image} sizes="(min-width: 768px) 30vw, 78vw" />
                </figure>
                <span className="where-label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ProgrammePage>
  );
}
