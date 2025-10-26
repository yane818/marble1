
import React from 'react';
import type { Project } from '../types';

interface LatestProjectsProps {
  lang: any;
}

const projects: Project[] = [
  { id: 1, image: 'https://picsum.photos/seed/project1/600/800', titleKey: 'ceramicEvolution', categoryKey: 'livingroom' },
  { id: 2, image: 'https://picsum.photos/seed/project2/600/800', titleKey: 'ceramicEvolution', categoryKey: 'bathroom' },
  { id: 3, image: 'https://picsum.photos/seed/project3/600/800', titleKey: 'ceramicEvolution', categoryKey: 'livingroom' },
];

const ProjectCard: React.FC<{ project: Project; lang: any }> = ({ project, lang }) => (
  <div className="group">
    <div className="overflow-hidden">
      <img src={project.image} alt={lang[project.titleKey]} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
    </div>
    <div className="mt-4 text-center">
      <h3 className="text-lg font-medium tracking-wider uppercase">{lang[project.titleKey]}</h3>
      <p className="text-sm text-gray-500 uppercase">{lang[project.categoryKey]}</p>
    </div>
  </div>
);


const LatestProjects: React.FC<LatestProjectsProps> = ({ lang }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-medium tracking-widest uppercase">{lang.latestProject}</h2>
          <div className="w-16 h-px bg-gray-300 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestProjects;
