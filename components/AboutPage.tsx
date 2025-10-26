
import React from 'react';
import PageHeader from './PageHeader';

interface AboutPageProps {
  lang: any;
}

const teamMembers = [
  { id: 1, image: 'https://picsum.photos/seed/team1/400/400', nameKey: 'ceoName', titleKey: 'ceoTitle' },
  { id: 2, image: 'https://picsum.photos/seed/team2/400/400', nameKey: 'designerName', titleKey: 'designerTitle' },
  { id: 3, image: 'https://picsum.photos/seed/team3/400/400', nameKey: 'salesName', titleKey: 'salesTitle' },
];

const AboutPage: React.FC<AboutPageProps> = ({ lang }) => {
  return (
    <div className="bg-white">
      <PageHeader title={lang.aboutUsTitle} />
      
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl font-medium tracking-widest uppercase">{lang.ourMission}</h2>
              <div className="w-16 h-px bg-gray-300 my-4"></div>
              <p className="text-gray-600 leading-relaxed mb-4">{lang.missionText}</p>
              <p className="text-gray-600 leading-relaxed">{lang.missionText2}</p>
            </div>
            <div className="order-1 md:order-2">
              <img src="https://picsum.photos/seed/about-mission/800/600" alt="Our Mission" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-medium tracking-widest uppercase">{lang.meetTheTeam}</h2>
            <div className="w-16 h-px bg-gray-300 mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map(member => (
              <div key={member.id} className="text-center">
                <div className="relative inline-block">
                    <img src={member.image} alt={lang[member.nameKey]} className="w-48 h-48 rounded-full object-cover mx-auto" />
                </div>
                <h3 className="text-lg font-medium tracking-wider uppercase mt-6">{lang[member.nameKey]}</h3>
                <p className="text-sm text-gray-500 uppercase">{lang[member.titleKey]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
