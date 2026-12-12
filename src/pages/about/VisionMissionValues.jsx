import AboutSubNav from '../../components/about/AboutSubNav';
import MissionBlock from '../../components/about/MissionBlock';
import NextPage from '../../components/about/NextPage';
import PageHero from '../../components/about/PageHero';
import PinVision from '../../components/about/PinVision';
import ValuesFan from '../../components/about/ValuesFan';
import Star from '../../components/brand/Star';
import FloatingUI from '../../components/layout/FloatingUI';
import Footer from '../../components/layout/Footer';
import Photo from '../../components/ui/Photo';
import { vision } from '../../data/about/vision';
import { usePage } from '../../hooks/usePage';
import '../../components/about/about.css';
import '../../components/about/vision.css';

export default function VisionMissionValues() {
  usePage(vision.meta);
  const { hero } = vision;

  return (
    <>
      <PageHero crumbs={['About Us', 'Vision, Mission & Values']} title={hero.title} intro={hero.intro} accent="blue">
        {/* The walk to school, with the logo's star ahead: where we're headed. */}
        <div className="vh-visual">
          <figure className="vh-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 600px, 92vw" />
          </figure>
          <span className="vh-star">
            <Star className="vh-star-svg" />
          </span>
        </div>
      </PageHero>

      <div className="about-body">
        <AboutSubNav current="vision" />
        <PinVision {...vision.vision} />
        <MissionBlock {...vision.mission} />
        <ValuesFan {...vision.values} />
        <NextPage current="vision" />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
