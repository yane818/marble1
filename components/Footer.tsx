
import React, { useState, useEffect } from 'react';
import { ArrowUpIcon } from './Icons';

interface FooterProps {
  lang: any;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);


  const linkSections = [
    {
      title: lang.customerServices,
      links: [lang.aboutUs, lang.returnsRefunds, lang.onlineStores, lang.termsConditions]
    },
    {
      title: lang.company,
      links: [lang.aboutUs, lang.blog, lang.orderTracking, lang.faqs, lang.contact]
    },
    {
      title: lang.socialMedia,
      links: [lang.facebook, lang.instagram, lang.twitter, lang.tumblr, lang.linkedin]
    },
    {
      title: lang.archive,
      links: [lang.clay, lang.design, lang.new, lang.plaster, lang.uncategorized]
    }
  ];

  return (
    <footer className="bg-black text-gray-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {linkSections.map(section => (
            <div key={section.title}>
              <h4 className="text-white font-semibold tracking-widest uppercase mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors duration-300 text-sm">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm">
          <p>{lang.copyright}</p>
        </div>
      </div>
      
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 end-5 rtl:end-auto rtl:start-5 p-3 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors duration-300 shadow-lg"
          aria-label="Scroll to top"
        >
          <ArrowUpIcon className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
