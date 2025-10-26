
import React from 'react';
import type { Product } from '../types';

const ProductCard: React.FC<{ product: Product; lang: any }> = ({ product, lang }) => (
  <div className="group text-center">
    <div className="relative overflow-hidden">
      <img src={product.image} alt={lang[product.nameKey]} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 aspect-square" />
      {product.salePrice && (
        <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-black text-white px-3 py-1 text-xs font-semibold tracking-wider uppercase">
          {lang.sale}
        </div>
      )}
    </div>
    <div className="mt-4">
      <h3 className="text-lg font-medium tracking-wider uppercase">{lang[product.nameKey]}</h3>
      <div className="mt-1 text-md text-gray-500">
        {product.salePrice ? (
          <>
            <span className="line-through me-2 rtl:me-0 rtl:ms-2">${product.price.toFixed(2)}</span>
            <span className="text-black font-semibold">${product.salePrice.toFixed(2)}</span>
          </>
        ) : (
          <span>${product.price.toFixed(2)}</span>
        )}
      </div>
    </div>
  </div>
);

export default ProductCard;
