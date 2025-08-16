import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, User, ShoppingBag, Search, Heart, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockNavItems } from '../mock';

const MobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef(null);
  const firstFocusableRef = useRef(null);
  const lastFocusableRef = useRef(null);

  // Focus trapping
  useEffect(() => {
    if (isOpen) {
      // Focus first element when drawer opens
      setTimeout(() => {
        firstFocusableRef.current?.focus();
      }, 100);

      // Handle ESC key
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
        }
      };

      // Handle tab trapping
      const handleTab = (e) => {
        if (!drawerRef.current) return;

        const focusableElements = drawerRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.key === 'Tab') {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      };

      document.addEventListener('keydown', handleEscape);
      document.addEventListener('keydown', handleTab);
      document.body.style.overflow = 'hidden';

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.removeEventListener('keydown', handleTab);
        document.body.style.overflow = 'auto';
      };
    }
  }, [isOpen]);

  const categoryGroups = {
    "Shop": [
      { name: "Men's Collection", href: "/men", icon: "👨" },
      { name: "Women's Collection", href: "/women", icon: "👩" },
      { name: "Kids Collection", href: "/kids", icon: "👶" },
      { name: "New Arrivals", href: "/new", icon: "✨" },
      { name: "Sale Items", href: "/sale", icon: "🏷️" }
    ],
    "Account": [
      { name: "My Account", href: "/account", icon: <User className="h-4 w-4" /> },
      { name: "My Orders", href: "/orders", icon: "📦" },
      { name: "Wishlist", href: "/wishlist", icon: <Heart className="h-4 w-4" /> },
      { name: "Cart", href: "/cart", icon: <ShoppingBag className="h-4 w-4" /> }
    ],
    "Support": [
      { name: "Contact Us", href: "/contact", icon: <Mail className="h-4 w-4" /> },
      { name: "Size Guide", href: "/size-guide", icon: "📏" },
      { name: "Shipping Info", href: "/shipping", icon: "🚚" },
      { name: "Returns", href: "/returns", icon: "↩️" }
    ]
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-3 rounded-md hover:bg-gray-100 transition-colors touch-manipulation"
        style={{ minWidth: '44px', minHeight: '44px' }}
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
      >
        <Menu className="h-6 w-6 text-gray-700" />
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        ref={drawerRef}
        className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: window.matchMedia('(prefers-reduced-motion: reduce)').matches 
            ? 'none' 
            : 'transform 300ms ease-in-out'
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-gray-900">
            Nexawears
          </Link>
          <button
            ref={firstFocusableRef}
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full hover:bg-gray-200 transition-colors touch-manipulation"
            style={{ minWidth: '44px', minHeight: '44px' }}
            aria-label="Close navigation menu"
          >
            <X className="h-6 w-6 text-gray-700" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              style={{ minHeight: '44px' }}
            />
          </div>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto">
          {Object.entries(categoryGroups).map(([groupName, items]) => (
            <div key={groupName} className="border-b">
              <h3 className="px-6 py-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">
                {groupName}
              </h3>
              <ul className="pb-4">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors touch-manipulation"
                      style={{ minHeight: '44px' }}
                    >
                      <span className="mr-3 text-lg flex-shrink-0">
                        {typeof item.icon === 'string' ? item.icon : item.icon}
                      </span>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="border-t bg-gray-50 p-4">
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/account"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-gray-900 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors touch-manipulation"
              style={{ minHeight: '44px' }}
            >
              <User className="h-4 w-4" />
              Sign In
            </Link>
            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:border-gray-900 transition-colors touch-manipulation"
              style={{ minHeight: '44px' }}
            >
              <ShoppingBag className="h-4 w-4" />
              Cart (2)
            </Link>
          </div>
          
          {/* Contact Info */}
          <div className="mt-4 pt-4 border-t text-center">
            <p className="text-sm text-gray-600 mb-2">Need Help?</p>
            <div className="flex justify-center space-x-4">
              <a
                href="tel:+919876543210"
                className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                aria-label="Call customer support"
              >
                <Phone className="h-4 w-4 mr-1" />
                Call
              </a>
              <a
                href="https://wa.me/919876543210"
                className="flex items-center text-sm text-green-600 hover:text-green-700"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact via WhatsApp"
              >
                <span className="mr-1">💬</span>
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <button
          ref={lastFocusableRef}
          className="sr-only"
          onFocus={() => firstFocusableRef.current?.focus()}
        >
          End of navigation
        </button>
      </div>
    </>
  );
};

export default MobileNavigation;