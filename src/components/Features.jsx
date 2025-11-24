import React from 'react';
import { FaUserTie, FaLaptop, FaBook } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaUserTie className="text-[#FBBF24] text-5xl" />,
      title: "Best Industry Leaders",
      description: "Learn from the best in the industry"
    },
    {
      icon: <FaLaptop className="text-[#FBBF24] text-5xl" />,
      title: "Learn Courses Online",
      description: "Access courses from anywhere"
    },
    {
      icon: <FaBook className="text-[#FBBF24] text-5xl" />,
      title: "Book Library & Store",
      description: "Extensive learning resources"
    }
  ];

  return (
    <section className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] py-20">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-100 hover:border-[#FBBF24]"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="bg-[#1E3A8A] rounded-full w-20 h-20 flex items-center justify-center">
                  {feature.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#1E3A8A] mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {feature.description}
              </p>

              {/* Link */}
              <a
                href="#"
                className="text-[#1E3A8A] hover:text-[#2563EB] font-semibold inline-flex items-center gap-2 transition-colors group"
              >
                View More
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;