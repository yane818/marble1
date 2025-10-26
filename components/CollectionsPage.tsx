
import React from 'react';
import PageHeader from './PageHeader';

interface CollectionsPageProps {
  lang: any;
}

const collections = [
  { id: 1, image: 'https://picsum.photos/seed/col1/600/800', nameKey: 'collection1Name', descKey: 'collection1Desc' },
  { id: 2, image: 'https://picsum.photos/seed/col2/600/800', nameKey: 'collection2Name', descKey: 'collection2Desc' },
  { id: 3, image: 'https://picsum.photos/seed/col3/600/800', nameKey: 'collection3Name', descKey: 'collection3Desc' },
  { id: 4, image: 'https://picsum.photos/seed/col4/600/800', nameKey: 'collection4Name', descKey: 'collection4Desc' },
  { id: 5, image: 'https://picsum.photos/seed/col5/600/800', nameKey: 'collection5Name', descKey: 'collection5Desc' },
  { id: 6, image: 'https://picsum.photos/seed/col6/600/800', nameKey: 'collection6Name', descKey: 'collection6Desc' },
];

const CollectionsPage: React.FC<CollectionsPageProps> = ({ lang }) => {
  return (
    <div className="bg-white">
      <PageHeader title={lang.collectionsTitle} />
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map(collection => (
              <div key={collection.id} className="group text-center">
                <div className="overflow-hidden">
                  <img src={collection.image} alt={lang[collection.nameKey]} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-medium tracking-wider uppercase">{lang[collection.nameKey]}</h3>
                  <p className="text-sm text-gray-500 mt-2">{lang[collection.descKey]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CollectionsPage;
