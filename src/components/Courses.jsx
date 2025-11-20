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
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-dark mb-4">Popular Course</h2>
          <p className="text-gray-600 text-lg italic">Limitless learning, more possibilities</p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden card-shadow">
                <div className="relative h-48 bg-gray-200">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-dark mb-2">{course.title}</h3>
                  <div className="flex items-center mb-3">
                    <img 
                      src={course.trainer} 
                      alt={course.trainerName}
                      className="w-8 h-8 rounded-full mr-2"
                    />
                    <span className="text-sm text-gray-600">{course.trainerName}</span>
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center">
                      {course.originalPrice ? (
                        <>
                          <span className="text-primary font-bold text-lg">{course.price}</span>
                          <span className="text-gray-500 line-through ml-2 text-sm">{course.originalPrice}</span>
                        </>
                      ) : (
                        <span className="text-green-600 font-bold text-lg">{course.price}</span>
                      )}
                    </div>
                    <div className="flex gap-3 text-gray-500">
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

          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FaArrowLeft />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary px-8 py-3">
            VIEW MORE
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;