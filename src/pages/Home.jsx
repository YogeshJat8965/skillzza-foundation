import { lazy, Suspense, startTransition, useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import Hero from '../components/sections/Hero';
import MarqueeBands from '../components/sections/MarqueeBands';
import { usePage } from '../hooks/usePage';
import { onSectionsReady } from '../lib/ready';
import { scrollToId } from '../lib/scroll';

const BelowFold = lazy(() => import('../BelowFold'));

const META = {
  title: 'Skillzza Foundation - Learn. Earn. Lead.',
  description:
    'Skillzza Foundation walks with young Indians - especially girls and women - on one connected journey: from staying in school, to future-ready skills, to a first job, to building enterprises of their own.',
};

export default function Home() {
  const [showRest, setShowRest] = useState(false);
  const { hash, state } = useLocation();
  usePage(META);

  // The hero paints first; the rest renders in an interruptible transition so it never blocks input.
  useEffect(() => {
    startTransition(() => setShowRest(true));
  }, []);

  // Arriving from an inner page with "/#section": wait for the sections, then scroll there.
  useEffect(() => {
    if (!hash) return;
    return onSectionsReady(() => requestAnimationFrame(() => scrollToId(hash.slice(1), { focus: state?.focus })));
  }, [hash, state]);

  return (
    <>
      <Hero />
      <MarqueeBands />
      {showRest && (
        <Suspense fallback={<div className="min-h-[100vh]" aria-hidden="true" />}>
          <BelowFold />
        </Suspense>
      )}
    </>
  );
}
