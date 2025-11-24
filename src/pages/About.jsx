// src/pages/About.js
import React from 'react';
import { FaGraduationCap, FaAward, FaUsers, FaEye, FaBullseye, FaChartLine, FaCalendar, FaTrophy, FaUserTie, FaBook, FaGlobe } from 'react-icons/fa';

const About = () => {
  // School administration data
  const administration = [
    {
      name: "Dr. Sarah Johnson",
      position: "Principal & Director",
      education: "Ph.D. in Educational Leadership - Harvard University",
      experience: "18 years in educational leadership",
      achievements: ["National Education Award 2020", "Published 15 research papers"]
    },
    {
      name: "Prof. Michael Chen",
      position: "Vice Principal - Academics",
      education: "M.Ed. in Curriculum Development - Stanford University",
      experience: "14 years in academic administration",
      achievements: ["Curriculum Innovation Award 2021", "STEM Education Specialist"]
    },
    {
      name: "Dr. Emily Rodriguez",
      position: "Head of Sciences",
      education: "Ph.D. in Molecular Biology - MIT",
      experience: "12 years in STEM education",
      achievements: ["National Science Fair Coordinator", "Research Grant Recipient"]
    },
    {
      name: "Mr. David Thompson",
      position: "Dean of Student Affairs",
      education: "M.A. in Educational Psychology - Columbia University",
      experience: "10 years in student development",
      achievements: ["Student Wellness Program Director", "Leadership Development Expert"]
    }
  ];

  // Academic achievements
  const academicAchievements = [
    { year: "2023", achievement: "98% pass rate in National Examinations" },
    { year: "2023", achievement: "25 students received full university scholarships" },
    { year: "2022", achievement: "1st Place in National Science Olympiad" },
    { year: "2022", achievement: "95% university acceptance rate" },
    { year: "2021", achievement: "International Math Competition Gold Medal" },
    { year: "2021", achievement: "Best Performing School in Region" }
  ];

  // School achievements
  const schoolAchievements = [
    { icon: FaTrophy, title: "Best School Award 2023", description: "National Education Excellence" },
    { icon: FaAward, title: "ISO 9001 Certified", description: "Quality Management System" },
    { icon: FaGlobe, title: "International Recognition", description: "Global School Partnership" },
    { icon: FaBook, title: "Innovation in Education", description: "Digital Learning Excellence" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">About Bright Future Academy</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              For over two decades, we have been shaping young minds and building futures through 
              excellence in education, character development, and innovative learning.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white -mt-8 relative z-10 rounded-lg shadow-lg mx-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FaCalendar className="text-3xl text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">1995</div>
              <div className="text-sm text-gray-600">Established</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FaGraduationCap className="text-3xl text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">5,000+</div>
              <div className="text-sm text-gray-600">Students Educated</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FaUsers className="text-3xl text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">150+</div>
              <div className="text-sm text-gray-600">Expert Faculty</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FaTrophy className="text-3xl text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">50+</div>
              <div className="text-sm text-gray-600">National Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our History */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Our History & Legacy</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  <strong className="text-blue-700">Bright Future Academy</strong> was founded in 1995 by a group of visionary educators 
                  led by Dr. Robert Williams and Mrs. Elizabeth Brown. What began as a small institution 
                  with just 50 students in a modest building has grown into one of the region's most 
                  respected educational institutions.
                </p>
                <p>
                  Our founders believed in creating an environment where academic excellence meets 
                  character development. They envisioned a school that would not only produce top 
                  academic performers but also responsible citizens and future leaders.
                </p>
                <p>
                  Over the past 28 years, we have consistently evolved our curriculum, embraced 
                  technological advancements in education, and maintained our commitment to 
                  holistic development. Our alumni network of over 5,000 successful individuals 
                  stands as a testament to our enduring legacy.
                </p>
                <p>
                  Today, we continue to build on this rich heritage while innovating for the future, 
                  ensuring that every student who walks through our doors receives the foundation 
                  they need to succeed in an ever-changing world.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-gray-100 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Milestone Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">95</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">1995 - Foundation</h4>
                    <p className="text-gray-600 text-sm">School established with 50 students and 5 teachers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">02</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">2002 - Expansion</h4>
                    <p className="text-gray-600 text-sm">New campus built with modern facilities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">15</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">2015 - Excellence</h4>
                    <p className="text-gray-600 text-sm">Awarded National Best School Award</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">23</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">2023 - Innovation</h4>
                    <p className="text-gray-600 text-sm">Digital transformation and STEM center launch</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Guiding Principles</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The foundation upon which we build futures and shape characters
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-l-4 border-blue-600">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-blue-100 rounded-xl mr-4">
                  <FaEye className="text-blue-600 text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                To be the leading educational institution that nurtures innovative thinkers, 
                responsible global citizens, and lifelong learners who will shape a better 
                future through knowledge, compassion, and exemplary leadership.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  Global citizenship and cultural awareness
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  Innovation and critical thinking
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  Leadership and social responsibility
                </li>
              </ul>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-l-4 border-green-600">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-green-100 rounded-xl mr-4">
                  <FaBullseye className="text-green-600 text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                To provide a transformative educational experience that seamlessly blends academic 
                excellence with character development, fostering critical thinking, creativity, 
                and social responsibility in a supportive, inclusive, and technologically advanced environment.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Academic excellence and innovation
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Character and values education
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Holistic student development
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* School Administration */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">School Administration</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet our dedicated leadership team committed to educational excellence and student success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {administration.map((person, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center relative">
                  <FaUserTie className="text-white text-6xl opacity-80" />
                  <div className="absolute bottom-4 right-4 bg-white bg-opacity-20 rounded-full p-2">
                    <FaAward className="text-white text-lg" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{person.name}</h3>
                  <p className="text-blue-700 font-semibold mb-3">{person.position}</p>
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed">{person.education}</p>
                  <p className="text-xs text-gray-500 mb-4">{person.experience}</p>
                  <div className="border-t border-gray-100 pt-3">
                    <p className="text-xs text-gray-500 font-semibold mb-2">Key Achievements:</p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {person.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="w-1 h-1 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Achievements</h2>
            <p className="text-xl text-gray-600">
              Celebrating excellence in academic performance and student accomplishments
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaChartLine className="text-blue-600 mr-3" />
                Recent Academic Excellence
              </h3>
              <div className="space-y-4">
                {academicAchievements.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                    <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-sm font-bold flex-shrink-0">
                      {item.year}
                    </div>
                    <p className="text-gray-700">{item.achievement}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaTrophy className="text-yellow-500 mr-3" />
                Institutional Achievements
              </h3>
              <div className="grid gap-6">
                {schoolAchievements.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <item.icon className="text-blue-600 text-xl" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Become Part of Our Legacy</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our community of learners, innovators, and future leaders. Discover how 
            Bright Future Academy can help shape your child's future through quality education 
            and holistic development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors duration-300 shadow-lg">
              Schedule Campus Tour
            </button>
            <button className="border border-white hover:bg-white hover:text-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Download Prospectus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;