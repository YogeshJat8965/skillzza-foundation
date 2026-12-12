import AboutSubNav from '../../components/about/AboutSubNav';
import FocusAreas from '../../components/about/FocusAreas';
import GapStory from '../../components/about/GapStory';
import ImageBand from '../../components/about/ImageBand';
import NextPage from '../../components/about/NextPage';
import PageHero from '../../components/about/PageHero';
import FloatingUI from '../../components/layout/FloatingUI';
import Footer from '../../components/layout/Footer';
import Star from '../../components/brand/Star';
import Photo from '../../components/ui/Photo';
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { ourStory } from '../../data/about/ourStory';
import { usePage } from '../../hooks/usePage';
import { scrollToId } from '../../lib/scroll';
import '../../components/about/about.css';

export default function OurStory() {
  usePage(ourStory.meta);
  const { hero, gap, focus, band } = ourStory;
  const { hash, state } = useLocation();

  // Arriving with "#section" (e.g. a focus-area chip on another page): go there, opening the
  // chosen area.
  useEffect(() => {
    if (!hash) return;
    const raf = requestAnimationFrame(() => scrollToId(hash.slice(1), { focus: state?.focus }));
    return () => cancelAnimationFrame(raf);
  }, [hash, state]);

  return (
    <>
      <PageHero crumbs={['About Us', 'Our Story']} title={hero.title} intro={hero.intro} accent="red">
        {/* School, college, her own stall: three photos climbing like steps towards the logo's star. */}
        <div className="story-steps">
          <span className="story-glow" aria-hidden="true" />
          <Star className="story-star" />
          {hero.photos.map((photo, i) => (
            <figure key={photo.image} className={`story-step accent-${photo.accent}`} style={{ '--i': i }}>
              <Photo id={photo.image} priority={i === 0} sizes="(min-width: 1024px) 200px, 31vw" />
              <span className="story-step-dot" aria-hidden="true" />
            </figure>
          ))}
        </div>
      </PageHero>

      {/* The sub-nav stays pinned only while this wrapper is on screen, so it never covers the footer. */}
      <div className="about-body">
        <AboutSubNav current="our-story" />
        <FocusAreas {...focus} />
        <GapStory {...gap} />
        <ImageBand {...band} />
        <NextPage current="our-story" />
      </div>
      <Footer />
      <FloatingUI />
    </>
  );
}
