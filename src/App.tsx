import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AnnouncementsSection from './components/AnnouncementsSection';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import CommunitySection from './components/CommunitySection';
import DicePage from './components/DicePage';
import GuessNumberPage from './components/GuessNumberPage';
import DonationPage from './components/DonationPage';
import CreatorsPage from './components/CreatorsPage';
import MGEPage from './components/MGEPage';
import MigrationPage from './components/MigrationPage';
import AdminPage from './components/AdminPage';
import EliteHubPage from './components/EliteHubPage';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Alliance Command · Rise of Kingdoms',
  '/elite': 'Elite War Room · Alliance Command',
  '/mge': 'MGE Calendar · Alliance Command',
  '/migration': 'Migration · Rise of Kingdoms',
  '/creators': 'Creators Hub · Rise of Kingdoms',
  '/gofund2902': 'Support · Alliance Command',
  '/dice': 'War Hall Dice · Alliance Command',
  '/guess': "Scholar\'s Cipher · Daily Riddle",
  '/admin': 'Council Console · Admin',
};

function App() {
  const location = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[location.pathname] ?? PAGE_TITLES['/'];
  }, [location.pathname]);

  if (location.pathname === '/dice') return <DicePage />;
  if (location.pathname === '/guess') return <GuessNumberPage />;
  if (location.pathname === '/gofund2902') return <DonationPage />;
  if (location.pathname === '/creators') return <CreatorsPage />;
  if (location.pathname === '/mge') return <MGEPage />;
  if (location.pathname === '/migration') return <MigrationPage />;
  if (location.pathname === '/admin') return <AdminPage />;
  if (location.pathname === '/elite') return <EliteHubPage />;

  return (
    <div className="min-h-screen bg-aurora-2026 text-white">
      <Navigation />
      <HeroSection />
      <CommunitySection />
      <AnnouncementsSection />
      <StatsSection />
      <AboutSection />
      <Footer />
    </div>
  );
}

export default App;
