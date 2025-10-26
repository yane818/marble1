
import React from 'react';

interface PageHeaderProps {
  title: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title }) => (
  <div className="bg-stone-50 pt-32 pb-16 text-center">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl md:text-4xl font-medium tracking-widest uppercase">{title}</h1>
    </div>
  </div>
);

export default PageHeader;
