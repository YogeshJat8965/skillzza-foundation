import { PiFirstAidKitDuotone, PiHandHeartDuotone, PiMegaphoneDuotone } from 'react-icons/pi';
import AiAreas from '../../components/programmes/AiAreas';
import AiProgramme from '../../components/programmes/AiProgramme';
import { salusPage as page } from '../../data/programmes/ai';

const ICONS = {
  access: PiFirstAidKitDuotone,
  awareness: PiMegaphoneDuotone,
  care: PiHandHeartDuotone,
};

export default function SalusAI() {
  return (
    <AiProgramme id="salus-ai" page={page} jumpTo={page.areas.id}>
      <AiAreas {...page.areas} lead={page.meaning} icons={ICONS} />
    </AiProgramme>
  );
}
