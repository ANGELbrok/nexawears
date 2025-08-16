import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import Button from './Button';

const Hero = () => {
  const heroImageUrl = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop";

  // Preload critical hero image
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = heroImageUrl;
    document.head.appendChild(link);

    // Preconnect to external image domain
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = 'https://images.unsplash.com';
    document.head.appendChild(preconnect);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(preconnect);
    };
  }, [heroImageUrl]);

  return (
    <section 
      className="relative bg-gray-50 overflow-hidden"
      aria-labelledby="hero-heading"
      role="banner"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative min-h-[500px] md:min-h-[600px] flex items-center">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <OptimizedImage
              src={heroImageUrl}
              alt="Fashion clothing store display with organized wardrobe"
              className="w-full h-full object-cover"
              priority={true}
              width={1200}
              height={600}
              sizes="100vw"
              loading="eager"
            />
            <div 
              className="absolute inset-0 bg-black bg-opacity-40"
              aria-hidden="true"
            ></div>
          </div>

          {/* Content */}
          <div className="relative z-10 px-4 md:px-8 lg:px-12 max-w-2xl">
            <div className="text-white">
              <h1 
                id="hero-heading"
                className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              >
                Everyday style.
                <br />
                <span className="text-blue-400">Built to last.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg">
                Breathable fabrics. Tailored fit. Wear-all-day comfort.
                Discover our premium collection of streetwear essentials.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-blue-500 hover:bg-blue-600 transform hover:scale-105"
                  icon={<ArrowRight className="h-5 w-5" />}
                  aria-label="Shop new arrivals - Browse our latest collection"
                >
                  Shop New Arrivals
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900"
                  aria-label="View products under ₹2,999"
                >
                  Under ₹2,999
                </Button>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-10 right-10 w-20 h-20 bg-blue-500 rounded-full opacity-20 animate-pulse hidden lg:block" aria-hidden="true"></div>
          <div className="absolute bottom-20 right-32 w-12 h-12 bg-white rounded-full opacity-30 animate-bounce hidden lg:block" aria-hidden="true"></div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        aria-hidden="true"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;