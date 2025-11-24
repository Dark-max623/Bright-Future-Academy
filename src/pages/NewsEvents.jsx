// src/pages/NewsEvents.js
import React, { useState } from 'react';
import { 
  FaCalendarAlt, 
  FaNewspaper, 
  FaUser, 
  FaArrowRight, 
  FaClock,
  FaMapMarkerAlt,
  FaShare,
  FaBookmark,
  FaEnvelope,
  FaPaperPlane,
  FaSearch,
  FaFilter,
  FaImage,
  FaUpload,
  FaTimes
} from 'react-icons/fa';

const NewsEvents = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [email, setEmail] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [showImageUpload, setShowImageUpload] = useState(false);

  const categories = [
    { id: 'all', name: 'All News' },
    { id: 'academic', name: 'Academic' },
    { id: 'sports', name: 'Sports' },
    { id: 'events', name: 'Events' },
    { id: 'achievements', name: 'Achievements' },
    { id: 'announcements', name: 'Announcements' }
  ];

  const news = [
    {
      id: 1,
      title: "Bright Future Academy Wins National Science Fair 2024",
      excerpt: "Our students secured first place in the National Science Olympiad with their innovative renewable energy project that impressed judges from top universities.",
      content: "The Bright Future Academy science team, led by Dr. Emily Rodriguez, has won the prestigious National Science Fair 2024. Their project on sustainable energy solutions using solar power and innovative battery technology earned them the top prize among 150 competing schools.",
      date: "March 15, 2024",
      category: "achievements",
      author: "Dr. Sarah Johnson",
      readTime: "3 min read",
      image: "/api/placeholder/600/400",
      featured: true,
      tags: ["Science", "Achievement", "Competition"]
    },
    {
      id: 2,
      title: "New STEM Laboratory and Innovation Center Inaugurated",
      excerpt: "State-of-the-art STEM laboratory opened to enhance practical learning experiences and foster innovation among students.",
      content: "We are excited to announce the opening of our new STEM Innovation Center, equipped with the latest technology including 3D printers, robotics kits, and advanced computing facilities. This center will serve as a hub for creative learning and technological exploration.",
      date: "February 28, 2024",
      category: "academic",
      author: "Prof. Michael Chen",
      readTime: "4 min read",
      image: "/api/placeholder/600/400",
      featured: true,
      tags: ["STEM", "Infrastructure", "Innovation"]
    },
    {
      id: 3,
      title: "Annual Sports Day 2024 Breaks Previous Records",
      excerpt: "Record-breaking performances and outstanding sportsmanship displayed during our annual sports event with 95% student participation.",
      content: "The 2024 Annual Sports Day witnessed exceptional performances across various disciplines. New records were set in track and field events, and the spirit of sportsmanship was evident throughout the competition.",
      date: "February 15, 2024",
      category: "sports",
      author: "Mr. David Thompson",
      readTime: "2 min read",
      image: "/api/placeholder/600/400",
      featured: false,
      tags: ["Sports", "Achievement", "Students"]
    },
    {
      id: 4,
      title: "School Ranked Among Top 10 in State for Academic Excellence",
      excerpt: "Bright Future Academy has been ranked 7th in the state for overall academic performance and student development.",
      content: "Based on the latest educational rankings, our school has been recognized as one of the top 10 educational institutions in the state. This achievement reflects our commitment to academic excellence and holistic development.",
      date: "January 30, 2024",
      category: "academic",
      author: "Dr. Sarah Johnson",
      readTime: "3 min read",
      image: "/api/placeholder/600/400",
      featured: false,
      tags: ["Ranking", "Academic", "Excellence"]
    },
    {
      id: 5,
      title: "Cultural Festival 2024: Celebrating Diversity and Unity",
      excerpt: "Three-day cultural extravaganza showcasing the rich diversity of our student community through music, dance, and art.",
      content: "Our annual Cultural Festival brought together students, parents, and staff to celebrate the diverse backgrounds that make up our school community. The event featured performances, food stalls, and art exhibitions from different cultures.",
      date: "January 20, 2024",
      category: "events",
      author: "Ms. Maria Gonzalez",
      readTime: "5 min read",
      image: "/api/placeholder/600/400",
      featured: false,
      tags: ["Culture", "Diversity", "Festival"]
    },
    {
      id: 6,
      title: "Students Develop AI-Based Learning Assistant",
      excerpt: "High school students create an innovative AI tool to help with personalized learning and academic support.",
      content: "A team of our brightest students has developed an AI-powered learning assistant that provides personalized study recommendations and academic support. This project demonstrates the innovative spirit and technical capabilities of our students.",
      date: "December 10, 2023",
      category: "achievements",
      author: "Prof. Michael Chen",
      readTime: "4 min read",
      image: "/api/placeholder/600/400",
      featured: false,
      tags: ["AI", "Technology", "Innovation"]
    }
  ];

  const events = [
    {
      id: 1,
      title: "Open House 2024",
      date: "April 10, 2024",
      time: "9:00 AM - 2:00 PM",
      location: "School Campus",
      description: "Prospective parents and students are invited to tour our facilities, meet our faculty, and learn about our academic programs and extracurricular activities.",
      image: "/api/placeholder/400/250",
      type: "admission",
      registration: true,
      seats: 150
    },
    {
      id: 2,
      title: "Annual Cultural Festival",
      date: "May 20-22, 2024",
      time: "8:00 AM - 4:00 PM Daily",
      location: "School Auditorium & Grounds",
      description: "Three-day celebration of arts, music, and cultural diversity featuring student performances, art exhibitions, and international cuisine.",
      image: "/api/placeholder/400/250",
      type: "cultural",
      registration: false,
      seats: null
    },
    {
      id: 3,
      title: "Parent-Teacher Conference Spring 2024",
      date: "June 5, 2024",
      time: "1:00 PM - 6:00 PM",
      location: "Main Building Classrooms",
      description: "Opportunity for parents to discuss student progress with teachers and administrators. Individual appointments available.",
      image: "/api/placeholder/400/250",
      type: "academic",
      registration: true,
      seats: 200
    },
    {
      id: 4,
      title: "Graduation Ceremony Class of 2024",
      date: "July 15, 2024",
      time: "10:00 AM",
      location: "School Grounds",
      description: "Celebrating the achievements of our graduating class of 2024. Ceremony followed by reception and photo opportunities.",
      image: "/api/placeholder/400/250",
      type: "ceremony",
      registration: true,
      seats: 500
    },
    {
      id: 5,
      title: "STEM Workshop for Middle School",
      date: "August 8, 2024",
      time: "9:00 AM - 12:00 PM",
      location: "STEM Innovation Center",
      description: "Hands-on workshop focusing on robotics, coding, and engineering principles for middle school students.",
      image: "/api/placeholder/400/250",
      type: "workshop",
      registration: true,
      seats: 30
    },
    {
      id: 6,
      title: "Sports Tournament - Inter School",
      date: "September 12-14, 2024",
      time: "8:00 AM - 5:00 PM",
      location: "School Sports Complex",
      description: "Annual inter-school sports tournament featuring basketball, soccer, volleyball, and athletics competitions.",
      image: "/api/placeholder/400/250",
      type: "sports",
      registration: true,
      seats: null
    }
  ];

  const filteredNews = news.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with: ${email}`);
      setEmail('');
    }
  };

  const featuredNews = news.filter(item => item.featured);
  const regularNews = filteredNews.filter(item => !item.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">News & Events</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest happenings, achievements, and upcoming events 
              at Bright Future Academy. Discover stories of success and mark your calendar 
              for exciting opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white sticky top-16 z-40 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-[#1E3A8A] text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative w-full lg:w-64">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search news and events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured News */}
      {featuredNews.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#1E3A8A] mb-8 flex items-center">
              <FaNewspaper className="text-[#1E3A8A] mr-3" />
              Featured Stories
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredNews.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100">
                  <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 relative flex items-center justify-center">
                    <FaImage className="text-[#1E3A8A] text-4xl" />
                    <div className="absolute top-4 left-4 bg-[#1E3A8A] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-blue-100 text-[#1E3A8A] text-xs font-semibold px-3 py-1 rounded-full">
                        {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                      </span>
                      <span className="text-gray-500 text-sm flex items-center">
                        <FaClock className="mr-1" />
                        {item.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1E3A8A] mb-3 group-hover:text-[#2563EB] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{item.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <FaUser className="mr-2" />
                        By {item.author}
                      </div>
                      <span className="text-gray-500 text-sm">{item.date}</span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <button className="text-[#1E3A8A] hover:text-[#2563EB] font-semibold flex items-center">
                        Read Full Story <FaArrowRight className="ml-2" />
                      </button>
                      <div className="flex space-x-2">
                        <button className="text-gray-400 hover:text-[#1E3A8A] transition-colors">
                          <FaBookmark />
                        </button>
                        <button className="text-gray-400 hover:text-[#1E3A8A] transition-colors">
                          <FaShare />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest News Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-[#1E3A8A] flex items-center">
              <FaNewspaper className="text-[#1E3A8A] mr-3" />
              Latest News
            </h2>
            <button 
              onClick={() => setShowImageUpload(true)}
              className="bg-[#1E3A8A] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center"
            >
              <FaUpload className="mr-2" />
              Add News
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularNews.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative flex items-center justify-center">
                  <FaImage className="text-gray-400 text-3xl" />
                  <div className="absolute top-4 left-4 bg-[#1E3A8A] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#1E3A8A] mb-3 group-hover:text-[#2563EB] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{item.date}</span>
                    <span className="flex items-center">
                      <FaClock className="mr-1" />
                      {item.readTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <button className="text-[#1E3A8A] hover:text-[#2563EB] font-semibold text-sm flex items-center">
                      Read More <FaArrowRight className="ml-1" />
                    </button>
                    <div className="flex space-x-2">
                      <button className="text-gray-400 hover:text-[#1E3A8A] transition-colors">
                        <FaBookmark />
                      </button>
                      <button className="text-gray-400 hover:text-[#1E3A8A] transition-colors">
                        <FaShare />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {regularNews.length === 0 && (
            <div className="text-center py-12">
              <FaNewspaper className="text-gray-400 text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#1E3A8A] mb-2">No news found</h3>
              <p className="text-gray-600">Try changing your search criteria or browse different categories.</p>
            </div>
          )}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1E3A8A] mb-8 flex items-center">
            <FaCalendarAlt className="text-[#1E3A8A] mr-3" />
            Upcoming Events
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="h-40 bg-gradient-to-br from-blue-100 to-blue-200 relative flex items-center justify-center">
                  <FaCalendarAlt className="text-[#1E3A8A] text-3xl" />
                  {event.registration && (
                    <div className="absolute top-4 right-4 bg-[#FBBF24] text-[#1E3A8A] px-2 py-1 rounded text-xs font-semibold">
                      Registration Open
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1E3A8A] mb-3">{event.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <FaCalendarAlt className="mr-3 text-[#1E3A8A]" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaClock className="mr-3 text-[#1E3A8A]" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaMapMarkerAlt className="mr-3 text-[#1E3A8A]" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                  <div className="flex items-center justify-between">
                    <button className="bg-[#1E3A8A] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      {event.registration ? 'Register Now' : 'Learn More'}
                    </button>
                    {event.seats && (
                      <span className="text-xs text-gray-500">{event.seats} seats available</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaEnvelope className="text-4xl mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and never miss important updates, news, and events 
            from Bright Future Academy.
          </p>
          
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-[#FBBF24] border-0"
              required
            />
            <button
              type="submit"
              className="bg-[#FBBF24] hover:bg-[#F59E0B] text-[#1E3A8A] px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
            >
              <FaPaperPlane className="mr-2" />
              Subscribe
            </button>
          </form>
          
          <p className="text-blue-200 text-sm mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Image Upload Modal */}
      {showImageUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-[#1E3A8A]">Add News with Image</h3>
              <button
                onClick={() => setShowImageUpload(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                {selectedImage ? (
                  <div className="relative">
                    <img src={selectedImage} alt="Preview" className="mx-auto max-h-48 rounded-lg" />
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div>
                    <FaImage className="text-gray-400 text-3xl mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Upload news image</p>
                    <label className="bg-[#1E3A8A] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg cursor-pointer transition-colors">
                      <FaUpload className="inline mr-2" />
                      Choose Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </div>
              
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="News Title"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A]"
                />
                <textarea
                  placeholder="News Content"
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A]"
                ></textarea>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A]">
                  <option value="">Select Category</option>
                  {categories.filter(cat => cat.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowImageUpload(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 bg-[#1E3A8A] hover:bg-[#2563EB] text-white py-2 rounded-lg font-semibold transition-colors">
                  Publish News
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsEvents;