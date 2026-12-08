/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BiodataView } from './components/BiodataView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ResumeView } from './components/ResumeView';
import { PORTFOLIO_DATA, PageRoute } from './data/portfolioData';

const THEME_STORAGE_KEY = 'portfolio-theme-preference';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'resume') return 'resume';
  if (hash === 'biodata') return 'biodata';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parseHashRoute);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (currentPage === 'resume') {
      document.title = `Resume | ${PORTFOLIO_DATA.fullName}`;
    } else if (currentPage === 'biodata') {
      document.title = `Bio-data | ${PORTFOLIO_DATA.fullName}`;
    } else {
      document.title = `${PORTFOLIO_DATA.fullName} | Portfolio`;
    }
  }, [currentPage]);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <div className="flex-1">
        {currentPage === 'home' && <HomeView onNavigate={handleNavigate} />}
        {currentPage === 'resume' && <ResumeView />}
        {currentPage === 'biodata' && <BiodataView />}
      </div>
      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
