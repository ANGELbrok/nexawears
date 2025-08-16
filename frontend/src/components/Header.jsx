import React, { useState } from 'react';
import { Search, ShoppingBag, User, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import MobileNavigation from './MobileNavigation';
import { mockNavItems } from '../mock';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      {/* Skip to main content link */}
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>

      {/* Top Bar */}
      <div className="bg-gray-100 text-gray-700 text-sm py-2" role="banner">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span>Free shipping on orders over ₹1,999 | Easy 30-day returns | Cash on Delivery available</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50" role="banner">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Mobile Menu Button */}
            <MobileNavigation />

            {/* Logo */}
            <div className="flex-shrink-0">
              <Link 
                to="/" 
                className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                aria-label="Nexawears - Go to homepage"
              >
                Nexawears
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8" role="navigation" aria-label="Main navigation">
              {mockNavItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-700 hover:text-blue-500 font-medium transition-colors duration-200 py-2 px-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  aria-current={window.location.pathname === item.href ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-2">
              {/* Search */}
              <button
                className="p-3 rounded-md hover:bg-gray-100 transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label={isSearchOpen ? 'Close search' : 'Open search'}
                aria-expanded={isSearchOpen}
                style={{ minWidth: '44px', minHeight: '44px' }}
              >
                <Search className="h-5 w-5 text-gray-700" aria-hidden="true" />
              </button>

              {/* Wishlist - Desktop Only */}
              <Link
                to="/wishlist"
                className="hidden md:flex p-3 rounded-md hover:bg-gray-100 transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="View wishlist"
                style={{ minWidth: '44px', minHeight: '44px' }}
              >
                <Heart className="h-5 w-5 text-gray-700" aria-hidden="true" />
              </Link>

              {/* User Account - Desktop Only */}
              <Link
                to="/account"
                className="hidden md:flex p-3 rounded-md hover:bg-gray-100 transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="My account"
                style={{ minWidth: '44px', minHeight: '44px' }}
              >
                <User className="h-5 w-5 text-gray-700" aria-hidden="true" />
              </Link>

              {/* Shopping Bag */}
              <Link
                to="/cart"
                className="p-3 rounded-md hover:bg-gray-100 transition-colors relative touch-manipulation focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Shopping cart (2 items)"
                style={{ minWidth: '44px', minHeight: '44px' }}
              >
                <ShoppingBag className="h-5 w-5 text-gray-700" aria-hidden="true" />
                <span 
                  className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold"
                  aria-hidden="true"
                >
                  2
                </span>
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          {isSearchOpen && (
            <div className="pb-4" role="search">
              <div className="relative">
                <label htmlFor="header-search" className="sr-only">
                  Search for products
                </label>
                <input
                  type="text"
                  id="header-search"
                  placeholder="Search for products..."
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  style={{ minHeight: '44px' }}
                  autoComplete="off"
                  autoFocus
                />
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;