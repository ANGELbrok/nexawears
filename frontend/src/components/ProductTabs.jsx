import React, { useState } from 'react';
import { Truck, RotateCcw, Shirt, Leaf } from 'lucide-react';

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', label: 'Description', icon: Shirt },
    { id: 'fabric', label: 'Fabric & Care', icon: Leaf },
    { id: 'shipping', label: 'Shipping & Returns', icon: Truck },
  ];

  const tabContent = {
    description: (
      <div className="prose max-w-none">
        <p className="text-gray-700 leading-relaxed mb-4">
          The {product.name} embodies the perfect blend of contemporary style and everyday comfort. 
          Crafted with premium materials and attention to detail, this piece is designed to be a 
          staple in your wardrobe for years to come.
        </p>
        <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
        <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4">
          <li>Premium quality construction with reinforced seams</li>
          <li>Breathable fabric for all-day comfort</li>
          <li>Modern fit designed for Indian body types</li>
          <li>Pre-shrunk fabric to maintain size after washing</li>
          <li>Fade-resistant colors that stay vibrant</li>
        </ul>
        <h4 className="font-semibold text-gray-900 mb-2">Perfect For:</h4>
        <p className="text-gray-700">
          Casual outings, office wear, weekend activities, or any occasion where you want to 
          look effortlessly stylish while feeling comfortable.
        </p>
      </div>
    ),
    fabric: (
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Fabric Composition</h4>
          <div className="bg-gray-50 p-4 rounded-lg">
            <ul className="space-y-2 text-gray-700">
              <li><strong>Material:</strong> 100% Premium Cotton</li>
              <li><strong>Weight:</strong> 180 GSM</li>
              <li><strong>Weave:</strong> Single Jersey</li>
              <li><strong>Finish:</strong> Enzyme washed for softness</li>
            </ul>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Care Instructions</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm">🧺</span>
              </div>
              <div>
                <h5 className="font-medium text-gray-900">Washing</h5>
                <p className="text-sm text-gray-600">Machine wash cold (30°C max). Use mild detergent.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm">🌡️</span>
              </div>
              <div>
                <h5 className="font-medium text-gray-900">Drying</h5>
                <p className="text-sm text-gray-600">Tumble dry low or hang dry in shade.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm">🔥</span>
              </div>
              <div>
                <h5 className="font-medium text-gray-900">Ironing</h5>
                <p className="text-sm text-gray-600">Iron on medium heat. Use steam if needed.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm">🧪</span>
              </div>
              <div>
                <h5 className="font-medium text-gray-900">Chemical Care</h5>
                <p className="text-sm text-gray-600">Do not bleach. Dry clean if necessary.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <h5 className="font-medium text-green-800 mb-2">Sustainability</h5>
          <p className="text-green-700 text-sm">
            Our cotton is sourced from sustainable farms that follow eco-friendly practices. 
            The fabric is OEKO-TEX certified, ensuring it's free from harmful chemicals.
          </p>
        </div>
      </div>
    ),
    shipping: (
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Truck className="h-5 w-5 text-blue-500" />
            Shipping Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h5 className="font-medium text-blue-900 mb-2">Standard Delivery</h5>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• 3-5 business days</li>
                <li>• Free on orders over ₹1,999</li>
                <li>• ₹99 for orders below ₹1,999</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h5 className="font-medium text-green-900 mb-2">Express Delivery</h5>
              <ul className="text-green-800 text-sm space-y-1">
                <li>• 1-2 business days</li>
                <li>• ₹199 for all orders</li>
                <li>• Available in major cities</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-blue-500" />
            Returns & Exchange
          </h4>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h5 className="font-medium text-gray-900 mb-2">30-Day Return Policy</h5>
              <p className="text-gray-700 text-sm mb-3">
                Don't love it? Return it within 30 days for a full refund or exchange.
              </p>
              <ul className="text-gray-600 text-sm space-y-1">
                <li>• Items must be unworn with original tags</li>
                <li>• Free return pickup for orders over ₹1,999</li>
                <li>• Refunds processed within 5-7 business days</li>
                <li>• Exchange for different size/color available</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-2">How to Return</h5>
              <ol className="text-gray-700 text-sm space-y-1 list-decimal list-inside">
                <li>Log into your account and select the item to return</li>
                <li>Print the prepaid return label</li>
                <li>Pack the item in original packaging</li>
                <li>Schedule a pickup or drop at nearest pickup point</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-3">Need Help?</h4>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/919876543210"
              className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium"
            >
              <span className="text-xl">📱</span>
              WhatsApp: +91 98765 43210
            </a>
            <a
              href="mailto:help@nexawears.com"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <span className="text-xl">✉️</span>
              Email: help@nexawears.com
            </a>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <div className="mt-16 border-t pt-12">
      {/* Tab Navigation */}
      <div className="border-b">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <IconComponent className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="py-8">
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default ProductTabs;