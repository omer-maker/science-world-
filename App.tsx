
import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import Home from './components/Home.tsx';
import LearnScience from './components/LearnScience.tsx';
import Games from './components/Games.tsx';
import YouTubeChannels from './components/YouTubeChannels.tsx';
import Gallery from './components/Gallery.tsx';
import FactOfTheDay from './components/FactOfTheDay.tsx';
import ProgressDashboard from './components/ProgressDashboard.tsx';
import FloatingChatbot from './components/FloatingChatbot.tsx';
import { Page } from './types.ts';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showFact, setShowFact] = useState<boolean>(false);

  useEffect(() => {
    // Show fact only once per session using sessionStorage
    if (!sessionStorage.getItem('factShown')) {
      const timer = setTimeout(() => {
        setShowFact(true);
        sessionStorage.setItem('factShown', 'true');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages: Page[] = ['home', 'learn', 'games', 'videos', 'gallery', 'progress'];
      if (validPages.includes(hash as Page)) {
        setCurrentPage(hash as Page);
      } else {
        setCurrentPage('home');
      }
    };

    // Call handler once on mount to set initial page based on URL
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);


  const renderPage = () => {
    switch (currentPage) {
      case 'learn':
        return <LearnScience />;
      case 'games':
        return <Games />;
      case 'videos':
        return <YouTubeChannels />;
      case 'gallery':
        return <Gallery />;
      case 'progress':
        return <ProgressDashboard />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col">
      <Header currentPage={currentPage} />
      <main className="flex-grow container mx-auto p-6 md:p-10">
        {renderPage()}
      </main>
      <Footer />
      {showFact && <FactOfTheDay onClose={() => setShowFact(false)} />}
      <FloatingChatbot />
    </div>
  );
};

export default App;
