import Glance from '../../components/programmes/Glance';
import PayItForward from '../../components/programmes/PayItForward';
import ProgrammePage, { PartnerBand } from '../../components/programmes/ProgrammePage';
import Photo from '../../components/ui/Photo';
import { Button } from '../../components/ui/primitives';
import { changemakerPage } from '../../data/programmes/enterprise';
import '../../components/programmes/enterprise.css';

export default function ChangemakerFellowship() {
  const { meta, hero, goal, loop, glance, closing } = changemakerPage;

  return (
    <ProgrammePage
      id="changemaker-fellowship"
      meta={meta}
      hero={hero}
      goal={goal}
      actions={
        <>
          <Button href="#get-involved" data-focus="young-people">
            {hero.primary}
          </Button>
          <Button href="#loop" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // The photo inside a turning ring of roles: the loop the page is about.
        <div className="cfh">
          <svg className="cfh-ring" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="94" pathLength="1" />
          </svg>
          <figure className="cfh-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 420px, 70vw" />
          </figure>
          <ul className="cfh-roles" aria-hidden="true">
            {loop.nodes.map((n, i) => (
              <li key={n.id} className={`cfh-role cfh-role-${i}`} style={{ '--i': i }}>
                {n.title}
              </li>
            ))}
          </ul>
        </div>
      }
      closing={
        <PartnerBand
          id="apply"
          tone="violet"
          title={closing.title}
          body={closing.body}
          cta={closing.cta}
          focus="young-people"
        />
      }
    >
      <PayItForward {...loop} />
      <Glance {...glance} />
    </ProgrammePage>
  );
}
