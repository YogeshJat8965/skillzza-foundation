import { PiCloudSunDuotone, PiDropDuotone, PiPlantDuotone, PiUsersThreeDuotone } from 'react-icons/pi';
import AiAreas from '../../components/programmes/AiAreas';
import AiProgramme from '../../components/programmes/AiProgramme';
import { aiSustainablePage as page } from '../../data/programmes/ai';

const ICONS = {
  climate: PiCloudSunDuotone,
  water: PiDropDuotone,
  farm: PiPlantDuotone,
  resilience: PiUsersThreeDuotone,
};

export default function AiSustainable() {
  return (
    <AiProgramme id="ai-for-sustainable-development" page={page} jumpTo={page.areas.id}>
      <AiAreas {...page.areas} icons={ICONS} />
    </AiProgramme>
  );
}
