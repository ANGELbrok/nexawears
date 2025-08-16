import React from 'react';
import Header from './Header';
import Hero from './Hero';
import USPStrip from './USPStrip';
import FeaturedCategories from './FeaturedCategories';
import NewArrivals from './NewArrivals';
import Testimonials from './Testimonials';
import Newsletter from './Newsletter';
import Footer from './Footer';
import SEOHead from './SEOHead';

const Home = () => {
  return (
    <div className="min-h-screen">
      <SEOHead 
        title="Nexawears - Premium Streetwear & Essentials | Everyday Style Built to Last"
        description="Discover premium streetwear and essentials at Nexawears. Breathable fabrics, tailored fit, wear-all-day comfort. Free shipping on orders over ₹1,999. Shop now!"
        canonical="https://nexawears.com"
        type="website"
      />
      
      <Header />
      <main>
        <Hero />
        <USPStrip />
        <FeaturedCategories />
        <NewArrivals />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Home;