import React from 'react';
import ProductCard from './ProductCard';
import { mockProducts } from '../mock';
import { ArrowRight } from 'lucide-react';

const RelatedProducts = ({ currentProduct }) => {
  // Get related products (excluding current product)
  const relatedProducts = mockProducts
    .filter(product => product.id !== currentProduct.id && product.category === currentProduct.category)
    .slice(0, 4);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 border-t pt-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">You Might Also Like</h2>
        <button className="hidden md:flex items-center gap-2 text-blue-500 hover:text-blue-600 font-semibold group transition-colors">
          View All
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;