
import React from 'react';
import { PlayIcon } from './Icons';

interface ShowcaseProps {
  lang: any;
}

const Showcase: React.FC<ShowcaseProps> = ({ lang }) => {
  return (
    <section className="py-20 bg-stone-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-10">
          <div className="w-full md:w-3/5">
            <div className="relative group">
              <img src="https://picsum.photos/seed/showcase/1000/600" alt="Showcase" className="w-full h-auto shadow-2xl" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-white/80 text-black flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                  <PlayIcon className="w-10 h-10 translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
          <div className="w-full md:w-2/5 md:ps-12 rtl:md:ps-0 rtl:md:pe-12 text-center md:text-left rtl:md:text-right">
            <h2 className="text-3xl font-medium tracking-wider uppercase">{lang.showcaseTitle}</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {lang.showcaseSubtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
