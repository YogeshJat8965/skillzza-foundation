import AiProgramme from '../../components/programmes/AiProgramme';
import AiSteps from '../../components/programmes/AiSteps';
import { Eyebrow } from '../../components/ui/primitives';
import { sdgLaunchpadPage as page } from '../../data/programmes/ai';

export default function SdgLaunchpad() {
  const { goals } = page;
  return (
    <AiProgramme id="sdg-launchpad" page={page} jumpTo={page.steps.id}>
      <AiSteps {...page.steps} variant="ladder" />

      <section className="container-x sdgs-wrap" aria-labelledby="sdgs-title">
        <Eyebrow accent="navy" id="sdgs-title">
          {goals.eyebrow}
        </Eyebrow>
        <ul className="sdgs">
          {goals.items.map((goal, i) => (
            <li key={goal.n} className="sdg" data-reveal style={{ '--i': i, '--sdg': goal.color }}>
              <span className="sdg-num">
                <span className="sr-only">Goal </span>
                {goal.n}
              </span>
              <span className="sdg-name">{goal.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </AiProgramme>
  );
}
