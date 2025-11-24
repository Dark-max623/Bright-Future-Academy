import React from 'react';
import { FaEnvelope, FaPhone, FaUserPlus, FaSignInAlt } from 'react-icons/fa';

const Header = () => {
  return (
    <div className="bg-[#1E3A8A] text-white text-sm py-2">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <FaEnvelope className="text-[#FBBF24]" />
            info@brightfuture.edu
          </span>
          <span className="flex items-center gap-2">
            <FaPhone className="text-[#FBBF24]" />
            +254111933103
          </span>
        </div>
        <div className="flex gap-4 items-center">
          <a href="#" className="hover:text-[#FBBF24] transition-colors flex items-center gap-1">
            <FaUserPlus className="text-sm" />
            Register
          </a>
          <span className="text-gray-300">|</span>
          <a href="#" className="hover:text-[#FBBF24] transition-colors flex items-center gap-1">
            <FaSignInAlt className="text-sm" />
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;