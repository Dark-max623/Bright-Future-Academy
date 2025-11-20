import React from 'react';

const Header = () => {
  return (
    <div className="bg-dark text-white text-sm py-2">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <i className="fas fa-envelope"></i>
            info@brightfuture.edu
          </span>
          <span className="flex items-center gap-1">
            <i className="fas fa-phone"></i>
            +1 (555) 123-4567
          </span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary transition-colors">Register</a>
          <span>|</span>
          <a href="#" className="hover:text-primary transition-colors">Login</a>
        </div>
      </div>
    </div>
  );
};

export default Header;