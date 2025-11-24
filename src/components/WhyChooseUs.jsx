import React from 'react';
import { FaAward, FaQuestionCircle, FaHeadset } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaAward className="text-primary text-5xl" />,
      title: "Highly Experienced",
      description: "Our instructors have years of industry experience and are experts in their fields."
    },
    {
      icon: <FaQuestionCircle className="text-primary text-5xl" />,
      title: "Question, Quiz & Course",
      description: "Interactive learning with quizzes, Q&A sessions, and comprehensive courses."
    },
    {
      icon: <FaHeadset className="text-primary text-5xl" />,
      title: "Dedicated Support",
      description: "24/7 student support to help you succeed in your learning journey."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-dark mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 text-lg italic">A choice that makes the difference.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-8 card-shadow rounded-lg bg-white hover:scale-105 transition-transform duration-300"
            >
              <div className="flex justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;