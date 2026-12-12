import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router';
import Navbar from './components/layout/Navbar';
import Preloader from './components/layout/Preloader';
import { useGlobalInteractions } from './hooks/useGlobalInteractions';
import Home from './pages/Home';
import { initSmoothScroll, resetScroll } from './lib/scroll';

const OurStory = lazy(() => import('./pages/about/OurStory'));
const VisionMissionValues = lazy(() => import('./pages/about/VisionMissionValues'));
const Mission2030Page = lazy(() => import('./pages/about/Mission2030Page'));
const Partners = lazy(() => import('./pages/about/Partners'));
const Careers = lazy(() => import('./pages/about/Careers'));
const Leadership = lazy(() => import('./pages/about/Leadership'));

export default function App() {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  useGlobalInteractions(navigate);
  useEffect(() => initSmoothScroll(), []);

  // A new page starts at the top (unless it was asked to open at a section).
  useLayoutEffect(() => {
    if (!hash) resetScroll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Preloader />
      {/* Re-mounted per page so scroll-spy and the active item follow the route. */}
      <Navbar key={pathname} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[100vh]" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Navigate to="/about/our-story" replace />} />
            <Route path="/about/our-story" element={<OurStory />} />
            <Route path="/about/vision-mission-values" element={<VisionMissionValues />} />
            <Route path="/about/mission-2030" element={<Mission2030Page />} />
            <Route path="/about/partners" element={<Partners />} />
            <Route path="/about/careers" element={<Careers />} />
            <Route path="/about/leadership" element={<Leadership />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
