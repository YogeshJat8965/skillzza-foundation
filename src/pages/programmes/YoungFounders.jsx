import { PiPlantDuotone, PiStorefrontDuotone, PiUsersThreeDuotone } from 'react-icons/pi';
import LaunchTrack from '../../components/programmes/LaunchTrack';
import ProgrammePage from '../../components/programmes/ProgrammePage';
import Photo from '../../components/ui/Photo';
import { Button } from '../../components/ui/primitives';
import { youngFoundersPage } from '../../data/programmes/enterprise';
import '../../components/programmes/enterprise.css';

const KIT_ICONS = [PiUsersThreeDuotone, PiPlantDuotone, PiStorefrontDuotone];

export default function YoungFounders() {
  const { meta, hero, goal, launch, statement } = youngFoundersPage;
  const t = statement.title;

  return (
    <ProgrammePage
      id="young-founders"
      meta={meta}
      hero={hero}
      goal={goal}
      actions={
        <>
          <Button href="#get-involved" data-focus="young-people">
            {hero.primary}
          </Button>
          <Button href="#stages" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // Her own work, with "job seeker" struck off and "job creator" pinned on.
        <div className="yfh">
          <span className="yfh-ring" aria-hidden="true" />
          <figure className="yfh-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 440px, 78vw" />
          </figure>
          <div className="yfh-badges" aria-hidden="true">
            <span className="yfh-badge yfh-today">
              <small>{hero.today.when}</small>
              <span className="yfh-struck">{hero.today.what}</span>
            </span>
            <span className="yfh-badge yfh-tomorrow">
              <small>{hero.tomorrow.when}</small>
              {hero.tomorrow.what}
            </span>
          </div>
        </div>
      }
    >
      <LaunchTrack {...launch} />

      <section className="container-x yfs-wrap" aria-labelledby="yfs-title">
        <div className="yfs on-dark" data-reveal>
          <h2 id="yfs-title" className="yfs-title">
            {t.before}
            <span className="yfs-today">{t.muted}</span>
            {t.middle}
            <span className="yfs-tomorrow">{t.bright}</span>
            {t.end}
          </h2>
          <ul className="yfs-kit">
            {statement.kit.map((label, i) => {
              const Icon = KIT_ICONS[i];
              return (
                <li key={label} style={{ '--i': i }}>
                  <Icon aria-hidden="true" />
                  {label}
                </li>
              );
            })}
          </ul>
          <div className="yfs-foot">
            <p className="yfs-note">{statement.note}</p>
            <Button href="#get-involved" data-focus="young-people" variant="light" magnetic burst>
              {statement.cta}
            </Button>
          </div>
        </div>
      </section>
    </ProgrammePage>
  );
}
