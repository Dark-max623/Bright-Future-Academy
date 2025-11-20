import React from 'react';
import { FaUserTie, FaLaptop, FaBook } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaUserTie className="text-primary text-4xl" />,
      title: "Best Industry Leaders",
      description: "Learn from the best in the industry"
    },
    {
      icon: <FaLaptop className="text-primary text-4xl" />,
      title: "Learn Courses Online",
      description: "Access courses from anywhere"
    },
    {
      icon: <FaBook className="text-primary text-4xl" />,
      title: "Book Library & Store",
      description: "Extensive learning resources"
    }
  ];

  return (
    <section className="bg-dark py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg p-8 text-center card-shadow"
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <a href="#" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
                View More <i className="fas fa-arrow-right text-sm"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;