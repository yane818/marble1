
import React, { useState, useEffect } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface HeroProps {
  lang: any;
  direction: 'ltr' | 'rtl';
}

const heroImages = [
  'https://picsum.photos/seed/hero1/1920/1080?grayscale&blur=1',
  'https://picsum.photos/seed/hero2/1920/1080?grayscale&blur=1',
  'https://picsum.photos/seed/hero3/1920/1080?grayscale&blur=1',
  'https://picsum.photos/seed/hero4/1920/1080?grayscale&blur=1',
];

const Hero: React.FC<HeroProps> = ({ lang, direction }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + heroImages.length) % heroImages.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const timer = setTimeout(nextSlide, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <section className="relative h-screen overflow-hidden">
      {heroImages.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundImage: `url('${src}')` }}
        />
      ))}
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center text-center text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-normal tracking-widest leading-tight uppercase">
            {lang.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-base md:text-lg text-gray-200">
            {lang.heroSubtitle}
          </p>
          <button className="mt-8 px-8 py-3 bg-black text-white text-sm font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors duration-300">
            {lang.downloadCatalog}
          </button>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 bg-black/50 p-3 text-white hover:bg-black transition-colors duration-300"
        aria-label="Previous slide"
      >
        {direction === 'ltr' ? <ArrowLeftIcon className="w-6 h-6" /> : <ArrowRightIcon className="w-6 h-6" />}
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 bg-black/50 p-3 text-white hover:bg-black transition-colors duration-300"
        aria-label="Next slide"
      >
        {direction === 'ltr' ? <ArrowRightIcon className="w-6 h-6" /> : <ArrowLeftIcon className="w-6 h-6" />}
      </button>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 rtl:space-x-reverse">
        {heroImages.map((_, index) => (
          <button key={index} onClick={() => goToSlide(index)} className="p-1" aria-label={`Go to slide ${index + 1}`}>
            <span className={`block w-2 h-2 rounded-full transition-colors duration-300 ${currentIndex === index ? 'bg-white' : 'bg-white/50 hover:bg-white/75'}`}></span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
