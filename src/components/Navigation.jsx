import React from 'react';
import { FaSearch } from 'react-icons/fa';

const Navigation = () => {
  return (
    <nav className="bg-white shadow-md py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">

        {/* Logo */}
        <div className="text-2xl font-extrabold text-gray-900 tracking-wide">
          Bright Future Academy
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {['Home', 'Courses', 'Membership', 'Pages', 'Events', 'Blog', 'Contact'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <button className="text-gray-700 hover:text-blue-600 transition-colors">
            <FaSearch size={18} />
          </button>

          {/* Mobile Menu Icon */}
          <button className="md:hidden text-gray-700 hover:text-blue-600">
            <i className="fas fa-bars text-lg"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
