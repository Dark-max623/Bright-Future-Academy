// src/pages/Contact.js
import React, { useState, useRef, useEffect } from 'react';
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaClock, 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaInstagram,
  FaPaperPlane,
  FaUser,
  FaQuestionCircle,
  FaSearch,
  FaArrowDown,
  FaWhatsapp
} from 'react-icons/fa';

const Contact = () => {
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm FutureBot, your AI assistant for Bright Future Academy. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const chatContainerRef = useRef(null);

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: "Visit Our Campus",
      details: ["123 Education Avenue", "Knowledge City, KC 10001", "Brightland"],
      description: "Main campus location"
    },
    {
      icon: FaPhone,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 123-4568"],
      description: "Mon-Fri from 8am to 6pm"
    },
    {
      icon: FaEnvelope,
      title: "Email Us",
      details: ["admissions@brightfuture.edu", "info@brightfuture.edu"],
      description: "We'll respond within 24 hours"
    },
    {
      icon: FaClock,
      title: "Office Hours",
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM"],
      description: "Closed on Sundays"
    }
  ];

  const faqs = [
    {
      question: "What are the school hours?",
      answer: "Our school operates from 8:00 AM to 3:00 PM for regular classes. Extended care is available until 6:00 PM for working parents."
    },
    {
      question: "Do you offer scholarships or financial aid?",
      answer: "Yes, we offer merit-based scholarships and need-based financial aid. Applications are reviewed on a case-by-case basis. Contact our admissions office for more details."
    },
    {
      question: "What is the student-to-teacher ratio?",
      answer: "We maintain a low student-to-teacher ratio of 15:1 in primary classes and 20:1 in secondary classes to ensure personalized attention."
    },
    {
      question: "Do you provide transportation services?",
      answer: "Yes, we have a fleet of school buses covering major routes in the city. Transportation fees are additional and based on distance."
    },
    {
      question: "What extracurricular activities are available?",
      answer: "We offer over 30 extracurricular activities including sports, music, drama, robotics, debate, and various clubs to cater to diverse interests."
    },
    {
      question: "How can I schedule a campus tour?",
      answer: "You can schedule a campus tour through our website, by calling our admissions office, or by using the AI chat assistant available on this page."
    }
  ];

  const socialMedia = [
    { icon: FaFacebook, name: 'Facebook', url: '#', color: 'text-blue-600' },
    { icon: FaTwitter, name: 'Twitter', url: '#', color: 'text-blue-400' },
    { icon: FaLinkedin, name: 'LinkedIn', url: '#', color: 'text-blue-700' },
    { icon: FaInstagram, name: 'Instagram', url: '#', color: 'text-pink-600' },
    { icon: FaWhatsapp, name: 'WhatsApp', url: '#', color: 'text-green-500' }
  ];

  const handleFAQToggle = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim() === '') return;

    // Add user message
    const userMessage = {
      id: chatMessages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setMessage('');

    // Simulate AI response after delay
    setTimeout(() => {
      const botResponse = {
        id: chatMessages.length + 2,
        text: getAIResponse(message),
        sender: 'bot',
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('admission') || message.includes('apply')) {
      return "Our admission process involves 5 simple steps: 1) Submit online application 2) Entrance assessment 3) Interview 4) Fee payment 5) Enrollment. Would you like me to send you the detailed admission guide?";
    } else if (message.includes('fee') || message.includes('tuition') || message.includes('cost')) {
      return "Our annual tuition fees range from $8,000 to $12,000 depending on the grade level. We offer flexible payment plans and scholarships. Would you like to see the detailed fee structure?";
    } else if (message.includes('tour') || message.includes('visit')) {
      return "I'd be happy to help you schedule a campus tour! We offer tours on weekdays from 9 AM to 3 PM. Please provide your preferred date and time, and I'll check availability.";
    } else if (message.includes('scholarship') || message.includes('financial aid')) {
      return "We offer both merit-based scholarships and need-based financial aid. The application deadline for next academic year is March 31st. Would you like me to send you the scholarship application form?";
    } else if (message.includes('program') || message.includes('curriculum')) {
      return "We offer comprehensive programs from Primary to High School with Science and Arts streams. Our curriculum focuses on holistic development and includes STEM education, arts, and sports. Which grade level are you interested in?";
    } else {
      return "Thank you for your message! I'm here to help with admissions, school programs, campus tours, and general inquiries. Could you please provide more specific details so I can assist you better?";
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Get In Touch With Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We're here to answer your questions and help you discover how Bright Future Academy 
              can shape your child's future. Reach out to us through any channel that's convenient for you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((item, index) => (
              <div key={index} className="text-center bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-[#1E3A8A] rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-[#FBBF24] text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-[#1E3A8A] mb-4">{item.title}</h3>
                <div className="space-y-2 mb-4">
                  {item.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">{detail}</p>
                  ))}
                </div>
                <p className="text-sm text-[#1E3A8A] font-semibold">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Location */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">Find Us Here</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Visit our campus and experience the Bright Future Academy difference
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
              {/* Google Maps Embed */}
              <div className="h-96 bg-gradient-to-br from-blue-50 to-blue-100 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <FaMapMarkerAlt className="text-[#FBBF24] text-4xl mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-[#1E3A8A] mb-2">Bright Future Academy</h3>
                    <p className="text-gray-600">123 Education Avenue, Knowledge City</p>
                    <p className="text-gray-600">Brightland, KC 10001</p>
                    <button className="mt-4 bg-[#1E3A8A] hover:bg-[#2563EB] text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-[#1E3A8A] mb-6">Campus Information</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-[#1E3A8A] mb-3">Main Campus Address</h4>
                  <div className="flex items-start space-x-3 text-gray-600">
                    <FaMapMarkerAlt className="text-[#FBBF24] mt-1 flex-shrink-0" />
                    <div>
                      <p>123 Education Avenue</p>
                      <p>Knowledge City, KC 10001</p>
                      <p>Brightland</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1E3A8A] mb-3">Transportation</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li>• School bus service available</li>
                    <li>• Metro: Knowledge City Station (5 min walk)</li>
                    <li>• Bus routes: 101, 205, 307</li>
                    <li>• Ample parking for visitors</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1E3A8A] mb-3">Nearby Landmarks</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Next to Central Public Library</li>
                    <li>• Opposite Knowledge Park</li>
                    <li>• Adjacent to Sports Complex</li>
                  </ul>
                </div>

                <button className="w-full bg-[#1E3A8A] hover:bg-[#2563EB] text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center">
                  <FaPaperPlane className="mr-2" />
                  Schedule Campus Tour
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about our school
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <button
                  onClick={() => handleFAQToggle(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none hover:bg-blue-50 rounded-xl transition-colors"
                >
                  <span className="font-semibold text-[#1E3A8A] text-lg">{faq.question}</span>
                  <FaArrowDown 
                    className={`text-[#1E3A8A] transition-transform duration-300 ${
                      activeFAQ === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div className={`px-6 pb-4 transition-all duration-300 ${
                  activeFAQ === index ? 'block' : 'hidden'
                }`}>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">
              Still have questions? We're here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#1E3A8A] hover:bg-[#2563EB] text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Call Us Now
              </button>
              <button 
                onClick={() => setChatOpen(true)}
                className="border border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Chat with AI Assistant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Newsletter */}
      <section className="py-16 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Stay Connected</h2>
              <p className="text-blue-100 text-lg mb-6">
                Follow us on social media for the latest updates, events, and insights 
                from Bright Future Academy.
              </p>
              <div className="flex space-x-4">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className={`bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 ${social.color} hover:scale-110`}
                  >
                    <social.icon className="text-xl" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white bg-opacity-10 rounded-xl p-8 border border-white border-opacity-20">
              <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
              <p className="text-blue-100 mb-6">
                Get monthly updates about school events, academic achievements, and important announcements.
              </p>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-[#FBBF24] border-0"
                />
                <button
                  type="submit"
                  className="w-full bg-[#FBBF24] hover:bg-[#F59E0B] text-[#1E3A8A] py-3 rounded-lg font-semibold transition-colors"
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* AI Chat Bot */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        chatOpen ? 'w-96 h-[500px]' : 'w-16 h-16'
      }`}>
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="w-16 h-16 bg-[#1E3A8A] hover:bg-[#2563EB] rounded-full shadow-lg flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
          >
            <FaQuestionCircle className="text-2xl" />
          </button>
        ) : (
          <div className="bg-white rounded-xl shadow-2xl flex flex-col h-full border border-gray-200">
            {/* Chat Header */}
            <div className="bg-[#1E3A8A] text-white px-4 py-3 rounded-t-xl flex justify-between items-center">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                  <FaUser className="text-sm" />
                </div>
                <div>
                  <h4 className="font-semibold">FutureBot AI Assistant</h4>
                  <p className="text-blue-100 text-xs">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-white hover:text-blue-200 transition-colors text-lg"
              >
                ×
              </button>
            </div>

            {/* Chat Messages */}
            <div 
              ref={chatContainerRef}
              className="flex-1 p-4 overflow-y-auto bg-gray-50"
            >
              <div className="space-y-4">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        msg.sender === 'user'
                          ? 'bg-[#1E3A8A] text-white rounded-br-none'
                          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-xs mt-1 ${
                        msg.sender === 'user' ? 'text-blue-200' : 'text-gray-500'
                      }`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message here..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#1E3A8A] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <FaPaperPlane />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Ask about admissions, programs, fees, or schedule a tour
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;