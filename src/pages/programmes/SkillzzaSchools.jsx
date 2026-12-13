import ImageBand from '../../components/about/ImageBand';
import ProgrammePage from '../../components/programmes/ProgrammePage';
import SchoolUpgrades from '../../components/programmes/SchoolUpgrades';
import Photo from '../../components/ui/Photo';
import { Button } from '../../components/ui/primitives';
import { skillzzaSchools } from '../../data/programmes/education';
import '../../components/programmes/education.css';

export default function SkillzzaSchools() {
  const { meta, hero, goal, upgrades, free } = skillzzaSchools;

  return (
    <ProgrammePage
      id="skillzza-schools"
      meta={meta}
      hero={hero}
      goal={goal}
      actions={
        <>
          <Button href="#get-involved">{hero.primary}</Button>
          <Button href="#labs" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // A classroom, with two smaller "windows" opening onto it: slates today, smiles tomorrow.
        <div className="ssh">
          <span className="ssh-block" aria-hidden="true" />
          <figure className="ssh-main">
            <Photo id={hero.images.main} priority sizes="(min-width: 1024px) 560px, 88vw" />
          </figure>
          <figure className="ssh-win ssh-win-top">
            <Photo id={hero.images.top} sizes="(min-width: 1024px) 220px, 36vw" />
          </figure>
          <figure className="ssh-win ssh-win-bottom">
            <Photo id={hero.images.bottom} sizes="(min-width: 1024px) 200px, 32vw" />
          </figure>
        </div>
      }
    >
      <SchoolUpgrades {...upgrades} />
      <ImageBand image={free.image} line={free.line} />
    </ProgrammePage>
  );
}
