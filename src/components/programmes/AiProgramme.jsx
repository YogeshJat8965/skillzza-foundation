import ProgrammePage, { PartnerBand } from './ProgrammePage';
import SignalHero from './SignalHero';
import { Button } from '../ui/primitives';
import './aiprog.css';

// Frame shared by the four AI for Impact pages: dark hero with the signal visual, the page's
// call to action twice (hero and closing band) and the home page's AI for Impact line to close.
export default function AiProgramme({ id, page, jumpTo, children }) {
  const { meta, hero, focus, goal, band, cta } = page;

  return (
    <ProgrammePage
      id={id}
      meta={meta}
      hero={{ ...hero, focus }}
      goal={goal}
      tone="dark"
      actions={
        <>
          <Button href={cta.href} data-focus={cta.focus} variant="light">
            {hero.primary}
          </Button>
          <Button href={`#${jumpTo}`} variant="ghost-light">
            {hero.secondary}
          </Button>
        </>
      }
      visual={<SignalHero image={hero.image} signal={hero.signal} />}
      closing={<PartnerBand title={band.title} body={band.body} cta={cta.label} href={cta.href} focus={cta.focus} />}
    >
      {children}
    </ProgrammePage>
  );
}
