import React, { useState } from 'react';
import { Instagram, Facebook, Twitter, Youtube, Mail, CheckCircle } from 'lucide-react';
import Button from './Button';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setIsSubscribed(true);
    setEmail('');

    // Reset success state after 3 seconds
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const footerSections = {
    shop: {
      title: 'Shop',
      links: [
        { name: "Men's Collection", href: "/men" },
        { name: "Women's Collection", href: "/women" },
        { name: "Kids Collection", href: "/kids" },
        { name: "New Arrivals", href: "/new" },
        { name: "Sale Items", href: "/sale" },
        { name: "Best Deals", href: "/deals" }
      ]
    },
    customerCare: {
      title: 'Customer Care',
      links: [
        { name: 'Shipping Information', href: '/shipping' },
        { name: 'Returns & Exchanges', href: '/returns' },
        { name: 'Size Guide', href: '/size-guide' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Track Your Order', href: '/track-order' },
        { name: 'FAQs', href: '/faq' }
      ]
    },
    company: {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
        { name: 'Sustainability', href: '/sustainability' },
        { name: 'Store Locator', href: '/stores' },
        { name: 'Wholesale', href: '/wholesale' }
      ]
    }
  };

  const socialLinks = [
    { name: 'Instagram', href: 'https://instagram.com/nexawears', icon: Instagram },
    { name: 'Facebook', href: 'https://facebook.com/nexawears', icon: Facebook },
    { name: 'Twitter', href: 'https://twitter.com/nexawears', icon: Twitter },
    { name: 'YouTube', href: 'https://youtube.com/nexawears', icon: Youtube }
  ];

  const paymentMethods = [
    { name: 'Visa', logo: 'VISA', color: 'text-blue-600' },
    { name: 'Mastercard', logo: 'MC', color: 'text-red-600' },
    { name: 'American Express', logo: 'AMEX', color: 'text-blue-800' },
    { name: 'UPI', logo: 'UPI', color: 'text-orange-600' },
    { name: 'JazzCash', logo: 'JAZZ', color: 'text-purple-600' },
    { name: 'EasyPaisa', logo: 'EASY', color: 'text-green-600' }
  ];

  return (
    <footer className="bg-white border-t" role="contentinfo">
      {/* Newsletter Section */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Stay Updated
            </h2>
            <p className="text-gray-600 mb-6">
              Subscribe to our newsletter for the latest fashion trends, exclusive offers, and new arrivals.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="newsletter-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    aria-describedby="newsletter-description"
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  loading={isLoading}
                  disabled={isSubscribed}
                  className="sm:w-auto"
                  icon={isSubscribed ? <CheckCircle className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                >
                  {isSubscribed ? 'Subscribed!' : 'Subscribe'}
                </Button>
              </div>
            </form>
            
            <p id="newsletter-description" className="text-xs text-gray-500 mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:pr-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Nexawears
              </h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Premium streetwear and essentials designed for the modern lifestyle. 
                Built to last with comfort and style in mind.
              </p>
              
              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Follow Us</h4>
                <div className="flex space-x-3">
                  {socialLinks.map((social) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        aria-label={`Follow us on ${social.name}`}
                      >
                        <IconComponent className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {Object.entries(footerSections).map(([key, section]) => (
              <div key={key}>
                <h4 className="font-semibold text-gray-900 mb-4 text-base">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 text-sm focus:outline-none focus:underline"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Payment Methods */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 font-medium">We Accept:</span>
              <div className="flex items-center space-x-2">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="bg-white border border-gray-200 rounded px-2 py-1 shadow-sm"
                    title={method.name}
                  >
                    <span className={`text-xs font-bold ${method.color}`}>
                      {method.logo}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <a 
                href="tel:+919876543210"
                className="hover:text-blue-600 transition-colors focus:outline-none focus:underline"
              >
                📞 +91 98765 43210
              </a>
              <a 
                href="mailto:help@nexawears.com"
                className="hover:text-blue-600 transition-colors focus:outline-none focus:underline"
              >
                ✉️ help@nexawears.com
              </a>
            </div>
          </div>

          {/* Copyright and Legal */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t text-sm text-gray-500">
            <div>
              <p>© {currentYear} Nexawears. All rights reserved.</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <a 
                href="/privacy-policy" 
                className="hover:text-gray-700 transition-colors focus:outline-none focus:underline"
              >
                Privacy Policy
              </a>
              <a 
                href="/terms-of-service" 
                className="hover:text-gray-700 transition-colors focus:outline-none focus:underline"
              >
                Terms of Service
              </a>
              <a 
                href="/cookies" 
                className="hover:text-gray-700 transition-colors focus:outline-none focus:underline"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;