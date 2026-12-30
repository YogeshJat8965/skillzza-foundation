import { useEffect } from 'react';
import { useLocation } from 'react-router';
import FloatingUI from '../components/layout/FloatingUI';
import Ecosystem from '../components/home/Ecosystem';
import GovernmentBand from '../components/home/GovernmentBand';
import HigherEd from '../components/home/HigherEd';
import HomeHero from '../components/home/HomeHero';
import ImpactApproach from '../components/home/ImpactApproach';
import NewsAndCta from '../components/home/NewsAndCta';
import ImagineBand from '../components/home/ImagineBand';
import WhatWeDo from '../components/home/WhatWeDo';
import WhoWeAre from '../components/home/WhoWeAre';
import '../components/home/home.css';
import Footer from '../components/layout/Footer';
import { hero } from '../data/home';
import { usePage } from '../hooks/usePage';
import { ScrollTrigger } from '../lib/motion';
import { markSectionsReady, onSectionsReady, resetSectionsReady } from '../lib/ready';
import { scrollToId } from '../lib/scroll';

const META = {
  title: 'Skillzza Foundation - Building an AI-ready India, one student at a time',
  description: hero.body,
};

export default function Home() {
  const { hash, state } = useLocation();
  usePage(META);

  useEffect(() => {
    ScrollTrigger.refresh();
    markSectionsReady();
    return resetSectionsReady;
  }, []);

  // Arriving from an inner page with "/#section": scroll there once the page has rendered.
  useEffect(() => {
    if (!hash) return;
    return onSectionsReady(() => requestAnimationFrame(() => scrollToId(hash.slice(1), { focus: state?.focus })));
  }, [hash, state]);

  return (
    <>
      <HomeHero />
      <WhoWeAre />
      <ImagineBand />
      <WhatWeDo />
      <ImpactApproach />
      <GovernmentBand />
      <HigherEd />
      <Ecosystem />
      <NewsAndCta />
      <Footer />
      <FloatingUI />
    </>
  );
}
