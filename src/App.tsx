import { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import ProblemsPage from './pages/ProblemsPage';
import ProblemDetailPage from './pages/ProblemDetailPage';
import DashboardPage from './pages/DashboardPage';
import PricingPage from './pages/PricingPage';
import Navigation from './components/Navigation';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'landing';
      setCurrentPage(hash);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'problems':
        return <ProblemsPage />;
      case 'problem':
        return <ProblemDetailPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'pricing':
        return <PricingPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {currentPage !== 'landing' && <Navigation currentPage={currentPage} />}
      {renderPage()}
    </div>
  );
}

export default App;
