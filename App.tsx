
import React, { useState, useEffect } from 'react';
import type { Language, Direction, Page } from './types';
import { translations } from './translations';

import Header from './components/Header';
import Hero from './components/Hero';
import LatestProjects from './components/LatestProjects';
import Partners from './components/Partners';
import Showcase from './components/Showcase';
import Products from './components/Products';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import CollectionsPage from './components/CollectionsPage';
import ShopPage from './components/ShopPage';
import ContactPage from './components/ContactPage';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [direction, setDirection] = useState<Direction>('ltr');
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    const newDirection = language === 'ar' ? 'rtl' : 'ltr';
    setDirection(newDirection);
    document.documentElement.lang = language;
    document.documentElement.dir = newDirection;
  }, [language]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const lang = translations[language];

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage lang={lang} />;
      case 'collections':
        return <CollectionsPage lang={lang} />;
      case 'shop':
        return <ShopPage lang={lang} />;
      case 'contact':
        return <ContactPage lang={lang} direction={direction} />;
      case 'home':
      default:
        return (
          <>
            <Hero lang={lang} direction={direction} />
            <LatestProjects lang={lang} />
            <Partners />
            <Showcase lang={lang} />
            <Products lang={lang} />
            <Newsletter lang={lang} />
          </>
        );
    }
  };

  return (
    <div className="bg-white font-sans text-gray-800">
      <Header 
        lang={lang} 
        currentLang={language} 
        setLang={setLanguage} 
        direction={direction} 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <main>
        {renderPage()}
      </main>
      <Footer lang={lang} />
    </div>
  );
};

export default App;
