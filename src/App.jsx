import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router';
import FormModal from './components/forms/FormModal';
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
const SkillzzaSchools = lazy(() => import('./pages/programmes/SkillzzaSchools'));
const PadhoAage = lazy(() => import('./pages/programmes/PadhoAage'));
const SkillupBharat = lazy(() => import('./pages/programmes/SkillupBharat'));
const CareerToCampus = lazy(() => import('./pages/programmes/CareerToCampus'));
const HerRise = lazy(() => import('./pages/programmes/HerRise'));
const YoungFounders = lazy(() => import('./pages/programmes/YoungFounders'));
const ChangemakerFellowship = lazy(() => import('./pages/programmes/ChangemakerFellowship'));
const AiSustainable = lazy(() => import('./pages/programmes/AiSustainable'));
const SalusAI = lazy(() => import('./pages/programmes/SalusAI'));
const AiFellowships = lazy(() => import('./pages/programmes/AiFellowships'));
const SdgLaunchpad = lazy(() => import('./pages/programmes/SdgLaunchpad'));
const HowToApply = lazy(() => import('./pages/hub/HowToApply'));
const CommunityProjects = lazy(() => import('./pages/hub/CommunityProjects'));
const Reports = lazy(() => import('./pages/hub/Reports'));
const NewsEvents = lazy(() => import('./pages/hub/NewsEvents'));
const Contact = lazy(() => import('./pages/contact/Contact'));
const Enquiry = lazy(() => import('./pages/contact/Enquiry'));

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
      <FormModal />
      {/* Re-mounted per page so scroll-spy and the active item follow the route. */}
      <Navbar key={pathname} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[100vh]" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/about" element={<Navigate to="/about/our-story" replace />} />
            <Route path="/about/our-story" element={<OurStory />} />
            <Route path="/about/vision-mission-values" element={<VisionMissionValues />} />
            <Route path="/about/mission-2030" element={<Mission2030Page />} />
            <Route path="/about/partners" element={<Partners />} />
            <Route path="/about/careers" element={<Careers />} />
            <Route path="/about/leadership" element={<Leadership />} />
            <Route path="/programmes" element={<Navigate to="/#what-we-do" replace />} />
            <Route path="/programmes/skillzza-schools" element={<SkillzzaSchools />} />
            <Route path="/programmes/padho-aage" element={<PadhoAage />} />
            <Route path="/programmes/skillup-bharat" element={<SkillupBharat />} />
            <Route path="/programmes/career-to-campus" element={<CareerToCampus />} />
            <Route path="/programmes/her-rise" element={<HerRise />} />
            <Route path="/programmes/young-founders" element={<YoungFounders />} />
            <Route path="/programmes/changemaker-fellowship" element={<ChangemakerFellowship />} />
            <Route path="/programmes/ai-for-sustainable-development" element={<AiSustainable />} />
            <Route path="/programmes/salus-ai" element={<SalusAI />} />
            <Route path="/programmes/ai-for-good-fellowships" element={<AiFellowships />} />
            <Route path="/programmes/sdg-launchpad" element={<SdgLaunchpad />} />
            <Route path="/scholarships" element={<Navigate to="/programmes/padho-aage" replace />} />
            <Route path="/scholarships/how-to-apply" element={<HowToApply />} />
            <Route path="/impact" element={<Navigate to="/#impact" replace />} />
            <Route path="/impact/community-projects" element={<CommunityProjects />} />
            <Route path="/impact/reports" element={<Reports />} />
            <Route path="/impact/news-and-events" element={<NewsEvents />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
