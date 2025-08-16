import React from 'react';
import ProductCard from './ProductCard';
import { mockProducts } from '../mock';
import { ArrowRight } from 'lucide-react';

const NewArrivals = () => {
  const newProducts = mockProducts.filter(product => product.isNew);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              New Arrivals
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl">
              Fresh styles just dropped. Be the first to wear the latest trends
            </p>
          </div>
          
          <button className="hidden md:flex items-center gap-2 text-blue-500 hover:text-blue-600 font-semibold group transition-colors">
            View All
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="text-center md:hidden">
          <button className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-500 transition-all duration-300">
            View All New Arrivals
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Why Choose Nexawears?
            </h3>
            <p className="text-gray-600">
              Premium quality meets affordable pricing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🧵</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Premium Fabrics</h4>
              <p className="text-gray-600 text-sm">
                100% organic cotton and sustainable materials
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✂️</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Perfect Fit</h4>
              <p className="text-gray-600 text-sm">
                Tailored specifically for Indian body types
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Lasting Quality</h4>
              <p className="text-gray-600 text-sm">
                Built to withstand daily wear and multiple washes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;