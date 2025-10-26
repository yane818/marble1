
import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductsProps {
  lang: any;
}

const products: Product[] = [
  { id: 1, image: 'https://picsum.photos/seed/prod1/600/600', nameKey: 'compact', price: 500, salePrice: 425 },
  { id: 2, image: 'https://picsum.photos/seed/prod2/600/600', nameKey: 'venice', price: 416 },
  { id: 3, image: 'https://picsum.photos/seed/prod3/600/600', nameKey: 'opulence', price: 500, salePrice: 420 },
  { id: 4, image: 'https://picsum.photos/seed/prod4/600/600', nameKey: 'resort', price: 360 },
];

const Products: React.FC<ProductsProps> = ({ lang }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-medium tracking-widest uppercase">{lang.shopOurProducts}</h2>
          <div className="w-16 h-px bg-gray-300 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
