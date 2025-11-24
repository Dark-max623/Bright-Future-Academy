import React from 'react';
import { FaUserTie, FaLaptop, FaBook } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaUserTie className="text-blue-600 text-5xl" />,
      title: "Best Industry Leaders",
      description: "Learn from the best in the industry"
    },
    {
      icon: <FaLaptop className="text-blue-600 text-5xl" />,
      title: "Learn Courses Online",
      description: "Access courses from anywhere"
    },
    {
      icon: <FaBook className="text-blue-600 text-5xl" />,
      title: "Book Library & Store",
      description: "Extensive learning resources"
    }
  ];

  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-10 shadow-md hover:shadow-xl transition-all text-center"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-5">
                {feature.description}
              </p>

              {/* Link */}
              <a
                href="#"
                className="text-blue-600 font-semibold hover:underline inline-flex items-center gap-2"
              >
                View More
                <span>→</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
