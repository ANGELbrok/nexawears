import React from 'react';
import Header from './Header';
import Hero from './Hero';
import USPStrip from './USPStrip';
import FeaturedCategories from './FeaturedCategories';
import NewArrivals from './NewArrivals';
import Testimonials from './Testimonials';
import Newsletter from './Newsletter';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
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