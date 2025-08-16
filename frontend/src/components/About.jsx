import React from 'react';
import { Leaf, Award, Heart, Users } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import SEOHead from './SEOHead';

const About = () => {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: '15+ years in fashion industry, passionate about sustainable clothing.'
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      bio: 'Award-winning designer focused on modern Indian fashion.'
    },
    {
      name: 'Amit Patel',
      role: 'Quality Director',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      bio: 'Textile engineer ensuring every piece meets our high standards.'
    },
    {
      name: 'Sneha Reddy',
      role: 'Customer Experience',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      bio: 'Dedicated to creating exceptional customer experiences.'
    }
  ];

  const values = [
    {
      icon: <Leaf className="h-8 w-8 text-green-500" />,
      title: 'Sustainability',
      description: 'We use organic cotton and eco-friendly processes to minimize our environmental impact.'
    },
    {
      icon: <Award className="h-8 w-8 text-blue-500" />,
      title: 'Quality',
      description: 'Every piece undergoes rigorous quality checks to ensure it meets our premium standards.'
    },
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: 'Comfort',
      description: 'Designed specifically for Indian body types with breathable fabrics and perfect fits.'
    },
    {
      icon: <Users className="h-8 w-8 text-purple-500" />,
      title: 'Community',
      description: 'Supporting local artisans and giving back to the communities where we operate.'
    }
  ];

  return (
    <div className="min-h-screen">
      <SEOHead 
        title="About Us - Nexawears | Premium Streetwear Brand"
        description="Learn about Nexawears' journey, our commitment to quality, sustainability, and creating premium streetwear designed for modern India."
        canonical="https://nexawears.com/about"
      />
      
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Story
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Born from a passion for quality and designed for the modern Indian lifestyle, 
                Nexawears is redefining streetwear with comfort, style, and sustainability at its core.
              </p>
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Everyday Style. Built to Last.
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Founded in 2020, Nexawears emerged from a simple observation: finding well-fitted, 
                    comfortable, and stylish clothing designed specifically for Indian body types was a challenge. 
                    We set out to change that.
                  </p>
                  <p>
                    Our journey began with a commitment to create premium streetwear that doesn't compromise 
                    on comfort or quality. Every piece in our collection is thoughtfully designed, 
                    rigorously tested, and crafted to be a staple in your wardrobe for years to come.
                  </p>
                  <p>
                    Today, we're proud to serve over 10,000 happy customers across India, each one 
                    experiencing the perfect blend of style, comfort, and durability that defines Nexawears.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
                  alt="Nexawears team working on designs"
                  className="rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-blue-500 bg-opacity-20 rounded-lg"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">What Drives Us</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Our values shape every decision we make, from design to delivery
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-center">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quality Promise */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Our Quality Promise</h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                      <p><strong>Premium Materials:</strong> Only the finest 100% organic cotton sourced from certified suppliers</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                      <p><strong>Perfect Fit:</strong> Extensive fit testing with diverse body types to ensure comfort for everyone</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                      <p><strong>Durability Testing:</strong> Every design undergoes wash and wear tests to guarantee longevity</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                      <p><strong>Ethical Production:</strong> Fair wages and safe working conditions for all our partners</p>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white bg-opacity-20 rounded-full p-8 inline-block mb-4">
                    <Award className="h-16 w-16" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">30-Day Guarantee</h3>
                  <p>If you're not completely satisfied, return it for a full refund</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability */}
        <section className="py-16 bg-green-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Sustainable Fashion</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                We believe fashion shouldn't cost the earth. Here's how we're making a difference
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌱</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Organic Cotton</h3>
                <p className="text-gray-600">
                  95% of our fabrics are made from certified organic cotton, grown without harmful pesticides
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">♻️</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Minimal Waste</h3>
                <p className="text-gray-600">
                  Our zero-waste production process ensures fabric scraps are recycled or repurposed
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📦</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Eco Packaging</h3>
                <p className="text-gray-600">
                  Biodegradable packaging made from recycled materials, plastic-free shipping
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                The passionate people behind Nexawears, dedicated to bringing you the best in fashion
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center group">
                  <div className="relative mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow"
                    />
                    <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-20 rounded-full transition-all duration-300"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience Nexawears?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of happy customers who've made Nexawears their go-to brand for premium streetwear
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Shop Now
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;