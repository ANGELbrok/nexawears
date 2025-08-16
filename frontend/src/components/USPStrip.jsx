import React from 'react';
import { Truck, RotateCcw, CreditCard, Shield } from 'lucide-react';

const USPStrip = () => {
  const features = [
    {
      icon: <Truck className="h-8 w-8 text-blue-500" />,
      title: "Free Shipping",
      description: "On orders over ₹1,999"
    },
    {
      icon: <RotateCcw className="h-8 w-8 text-blue-500" />,
      title: "Easy Returns",
      description: "30-day hassle-free returns"
    },
    {
      icon: <CreditCard className="h-8 w-8 text-blue-500" />,
      title: "Cash on Delivery",
      description: "Pay when you receive"
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      title: "Secure Shopping",
      description: "100% secure payments"
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4 group-hover:animate-pulse">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USPStrip;