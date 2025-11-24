// src/components/Navigation.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaUserGraduate, FaBars, FaTimes } from 'react-icons/fa';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admission', path: '/admission' },
    { name: 'News & Events', path: '/news-events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' }
  ];

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg py-4 sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              to="/" 
              className="text-2xl font-bold text-blue-900 tracking-tight hover:text-blue-800 transition-colors"
            >
              Bright Future Academy
            </Link>
            <div className="text-xs text-gray-500 tracking-wider mt-1">
              Excellence in Education Since 1995
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="px-4 py-2 text-gray-800 hover:text-blue-700 font-medium text-sm transition-all duration-300 hover:bg-blue-50 rounded-lg"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Section - Search and Student Portal */}
          <div className="flex items-center gap-4">
            {/* Search Icon */}
            <button className="hidden md:flex items-center text-gray-600 hover:text-blue-700 transition-colors p-2 hover:bg-blue-50 rounded-full">
              <FaSearch size={16} />
            </button>

            {/* Student Portal Button */}
            <button className="hidden md:flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 shadow-md hover:shadow-lg">
              <FaUserGraduate size={16} />
              Student Portal
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden text-gray-700 hover:text-blue-700 p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-3">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={handleMobileLinkClick}
                  className="px-4 py-3 text-gray-800 hover:text-blue-700 font-medium border-l-4 border-transparent hover:border-blue-700 hover:bg-blue-50 rounded-r-lg transition-all duration-300"
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Student Portal Button */}
              <div className="px-4 pt-2">
                <button className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300">
                  <FaUserGraduate size={16} />
                  Student Portal
                </button>
              </div>

              {/* Mobile Search */}
              <div className="px-4">
                <button className="w-full flex items-center justify-center gap-2 text-gray-600 hover:text-blue-700 border border-gray-300 hover:border-blue-700 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300">
                  <FaSearch size={16} />
                  Search
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;