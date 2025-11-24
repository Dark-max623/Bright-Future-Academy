import React from 'react';

const Hero = () => {
  return (
    <section
      className="relative h-[600px] md:h-[700px] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(/images/hero-bg.jpg)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
        <div className="text-white max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            THE BEST THEME FOR EDUCATION
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            Empowering students with modern learning tools and world-class education.
          </p>

          {/* Styled Button */}
          <button className="bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-2xl">
            BUY NOW
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
