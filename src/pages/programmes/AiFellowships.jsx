import ImageBand from '../../components/about/ImageBand';
import AiProgramme from '../../components/programmes/AiProgramme';
import AiSteps from '../../components/programmes/AiSteps';
import Glance from '../../components/programmes/Glance';
import { aiFellowshipsPage as page } from '../../data/programmes/ai';

export default function AiFellowships() {
  return (
    <AiProgramme id="ai-for-good-fellowships" page={page} jumpTo={page.steps.id}>
      <AiSteps {...page.steps} />
      <ImageBand image={page.who.image} line={page.who.line} />
      <Glance {...page.glance} accent="navy" />
    </AiProgramme>
  );
}
