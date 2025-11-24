import React from 'react';
import { FaAward, FaQuestionCircle, FaHeadset, FaGraduationCap, FaUsers, FaChartLine } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaAward className="text-[#FBBF24] text-5xl" />,
      title: "Academic Excellence",
      description: "Consistently ranked among top schools with 98% graduation rate and outstanding academic results."
    },
    {
      icon: <FaGraduationCap className="text-[#FBBF24] text-5xl" />,
      title: "Expert Faculty",
      description: "Our educators hold advanced degrees from prestigious universities with years of teaching experience."
    },
    {
      icon: <FaUsers className="text-[#FBBF24] text-5xl" />,
      title: "Personalized Learning",
      description: "Small class sizes and individualized attention ensure every student reaches their full potential."
    },
    {
      icon: <FaChartLine className="text-[#FBBF24] text-5xl" />,
      title: "Proven Success",
      description: "95% of our graduates gain admission to top universities and prestigious scholarship programs."
    },
    {
      icon: <FaQuestionCircle className="text-[#FBBF24] text-5xl" />,
      title: "Comprehensive Curriculum",
      description: "Balanced academic programs combining STEM, arts, and character development for holistic education."
    },
    {
      icon: <FaHeadset className="text-[#FBBF24] text-5xl" />,
      title: "Dedicated Support",
      description: "24/7 academic support, counseling services, and parent-teacher collaboration for student success."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">Why Choose Bright Future Academy?</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover what sets us apart as a premier educational institution dedicated to shaping tomorrow's leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-xl bg-white border border-gray-100 hover:border-[#FBBF24] hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex justify-center mb-6">
                <div className="bg-[#1E3A8A] rounded-full w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-[#1E3A8A] mb-2">98%</div>
              <div className="text-gray-600 text-sm">Graduation Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1E3A8A] mb-2">95%</div>
              <div className="text-gray-600 text-sm">University Acceptance</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1E3A8A] mb-2">25+</div>
              <div className="text-gray-600 text-sm">National Awards</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1E3A8A] mb-2">150+</div>
              <div className="text-gray-600 text-sm">Expert Faculty</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;