import React from 'react';
import { FaUsers, FaEye, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const Courses = () => {
  const courses = [
    {
      image: "/images/course1.jpg",
      title: "Web Development Bootcamp",
      trainer: "/images/trainer1.jpg",
      trainerName: "John Smith",
      price: "$49.99",
      originalPrice: "$99.99",
      students: 1250,
      views: 5400
    },
    {
      image: "/images/course2.jpg",
      title: "Data Science Fundamentals",
      trainer: "/images/trainer1.jpg",
      trainerName: "Sarah Johnson",
      price: "FREE",
      originalPrice: null,
      students: 890,
      views: 3200
    },
    {
      image: "/images/course3.jpg",
      title: "Mobile App Development",
      trainer: "/images/trainer1.jpg",
      trainerName: "Mike Chen",
      price: "$79.99",
      originalPrice: "$129.99",
      students: 670,
      views: 2800
    },
    {
      image: "/images/course4.jpg",
      title: "Digital Marketing Mastery",
      trainer: "/images/trainer1.jpg",
      trainerName: "Emily Davis",
      price: "$59.99",
      originalPrice: null,
      students: 1100,
      views: 4100
    }
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-gray-800">Popular Courses</h2>
          <p className="text-gray-600 mt-2 italic text-lg">
            Limitless learning, more possibilities
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden"
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden">
                <img 
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{course.title}</h3>

                {/* Trainer */}
                <div className="flex items-center mb-3">
                  <img 
                    src={course.trainer}
                    alt={course.trainerName}
                    className="w-9 h-9 rounded-full mr-2"
                  />
                  <span className="text-sm text-gray-600">{course.trainerName}</span>
                </div>

                {/* Price + Stats */}
                <div className="flex justify-between items-center mb-4">
                  {/* Price */}
                  <div className="flex items-center">
                    {course.originalPrice ? (
                      <>
                        <span className="text-blue-600 font-bold text-lg">{course.price}</span>
                        <span className="text-gray-500 line-through ml-2 text-sm">
                          {course.originalPrice}
                        </span>
                      </>
                    ) : (
                      <span className="text-green-600 font-bold text-lg">{course.price}</span>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex gap-4 text-gray-500">
                    <div className="flex items-center">
                      <FaUsers className="mr-1" size={14} />
                      <span className="text-sm">{course.students}</span>
                    </div>
                    <div className="flex items-center">
                      <FaEye className="mr-1" size={14} />
                      <span className="text-sm">{course.views}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-10">
          <button className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
            <FaArrowLeft />
          </button>
          <button className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
            <FaArrowRight />
          </button>
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <button className="px-10 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-all">
            VIEW MORE
          </button>
        </div>

      </div>
    </section>
  );
};

export default Courses;
