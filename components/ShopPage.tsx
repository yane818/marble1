
import React from 'react';
import PageHeader from './PageHeader';
import ProductCard from './ProductCard';
import type { Product } from '../types';

interface ShopPageProps {
  lang: any;
}

const shopProducts: Product[] = [
  { id: 1, image: 'https://picsum.photos/seed/prod1/600/600', nameKey: 'compact', price: 500, salePrice: 425 },
  { id: 2, image: 'https://picsum.photos/seed/prod2/600/600', nameKey: 'venice', price: 416 },
  { id: 3, image: 'https://picsum.photos/seed/prod3/600/600', nameKey: 'opulence', price: 500, salePrice: 420 },
  { id: 4, image: 'https://picsum.photos/seed/prod4/600/600', nameKey: 'resort', price: 360 },
  { id: 5, image: 'https://picsum.photos/seed/prod5/600/600', nameKey: 'compact', price: 520 },
  { id: 6, image: 'https://picsum.photos/seed/prod6/600/600', nameKey: 'venice', price: 450, salePrice: 400 },
  { id: 7, image: 'https://picsum.photos/seed/prod7/600/600', nameKey: 'opulence', price: 550 },
  { id: 8, image: 'https://picsum.photos/seed/prod8/600/600', nameKey: 'resort', price: 380 },
];

const ShopPage: React.FC<ShopPageProps> = ({ lang }) => {
  return (
    <div className="bg-white">
      <PageHeader title={lang.shopTitle} />
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {shopProducts.map((product) => (
              <ProductCard key={product.id} product={product} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShopPage;
