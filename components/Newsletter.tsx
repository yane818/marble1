
import React from 'react';

interface NewsletterProps {
  lang: any;
}

const Newsletter: React.FC<NewsletterProps> = ({ lang }) => {
  return (
    <section className="py-20 bg-stone-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-medium tracking-widest uppercase">{lang.subscribeTitle}</h2>
          <div className="w-16 h-px bg-gray-300 mx-auto mt-4"></div>
        </div>
        <form className="max-w-xl mx-auto flex">
          <input
            type="email"
            placeholder={lang.enterYourEmail}
            className="flex-grow px-4 py-3 text-sm bg-white border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-black text-white text-sm font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors duration-300"
          >
            {lang.subscribe}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
