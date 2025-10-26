
import React, { useState } from 'react';
import type { Language, Page } from '../types';
import { HamburgerIcon } from './Icons';

interface HeaderProps {
  lang: any;
  currentLang: Language;
  setLang: (lang: Language) => void;
  direction: 'ltr' | 'rtl';
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const LanguageSwitcher: React.FC<Pick<HeaderProps, 'currentLang' | 'setLang'>> = ({ currentLang, setLang }) => {
  const languages: Language[] = ['en', 'fr', 'ar'];
  return (
    <div className="flex items-center space-x-2 rtl:space-x-reverse">
      {languages.map((lang) => (
        <button
          key={lang}
          onClick={() => setLang(lang)}
          className={`px-2 py-1 text-xs font-semibold uppercase transition-colors duration-300 ${
            currentLang === lang ? 'text-black' : 'text-gray-400 hover:text-black'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
};


const Header: React.FC<HeaderProps> = ({ lang, currentLang, setLang, direction, currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks: Page[] = ['home', 'about', 'collections', 'shop', 'contact'];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  }

  return (
    <header className="absolute top-0 left-0 right-0 z-30 bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button onClick={() => handleNavClick('home')} className="text-2xl font-bold tracking-wider border-2 border-black px-2 py-1">
              BRDG
            </button>
          </div>
          <div className="hidden lg:flex lg:items-center lg:space-x-8 rtl:space-x-reverse">
            {navLinks.map((item) => (
              <button 
                key={item} 
                onClick={() => handleNavClick(item)} 
                className={`text-sm font-medium uppercase tracking-widest transition-colors duration-300 ${currentPage === item ? 'text-black' : 'text-gray-500 hover:text-black'}`}>
                {lang[item]}
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center space-x-4 rtl:space-x-reverse">
            <LanguageSwitcher currentLang={currentLang} setLang={setLang} />
            <HamburgerIcon className="w-6 h-6 text-black cursor-pointer" />
          </div>
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <HamburgerIcon className="w-6 h-6 text-black" />
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             {navLinks.map((item) => (
              <button 
                key={item} 
                onClick={() => handleNavClick(item)} 
                className={`block w-full px-3 py-2 rounded-md text-base font-medium text-center ${currentPage === item ? 'text-black bg-gray-100' : 'text-gray-700 hover:text-black hover:bg-gray-50'}`}>
                {lang[item]}
              </button>
            ))}
            <div className="flex justify-center pt-4">
                <LanguageSwitcher currentLang={currentLang} setLang={setLang} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
