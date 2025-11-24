import React, { useState, useEffect } from 'react';

const Register = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          return { ...prev, seconds: seconds - 1 };
        } else if (minutes > 0) {
          return { ...prev, minutes: minutes - 1, seconds: 59 };
        } else if (hours > 0) {
          return { ...prev, hours: hours - 1, minutes: 59, seconds: 59 };
        } else if (days > 0) {
          return { ...prev, days: days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for registering! We will contact you soon.');
  };

  return (
    <section
      className="py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'linear-gradient(rgba(30, 58, 138, 0.85), rgba(37, 99, 235, 0.85)), url(/images/register-bg.jpg)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE — TEXT + COUNTDOWN */}
          <div className="text-white">
            <h2 className="text-5xl font-extrabold mb-6">REGISTER NOW</h2>
            <p className="text-lg mb-10 text-blue-100 leading-relaxed">
              Limited time offer for new students. Secure your spot at Bright Future Academy and begin your journey to academic excellence today!
            </p>

            <div className="grid grid-cols-4 gap-4 max-w-md">
              {[
                { label: "Days", value: timeLeft.days },
                { label: "Hours", value: timeLeft.hours },
                { label: "Minutes", value: timeLeft.minutes },
                { label: "Seconds", value: timeLeft.seconds }
              ].map((item, i) => (
                <div key={i} className="bg-white/90 text-[#1E3A8A] text-center py-4 rounded-lg shadow-md border-2 border-[#FBBF24]">
                  <div className="text-3xl font-bold">
                    {item.value.toString().padStart(2, "0")}
                  </div>
                  <div className="text-sm font-medium text-gray-600">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE — FORM */}
          <div className="bg-white rounded-xl p-8 shadow-2xl border border-gray-100">
            <h3 className="text-2xl font-bold text-[#1E3A8A] mb-6 text-center">Secure Your Spot</h3>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-gray-800 font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] transition-colors"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-800 font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] transition-colors"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-800 font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] transition-colors"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1E3A8A] hover:bg-[#2563EB] text-white py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                GET IT NOW
              </button>

              <p className="text-center text-gray-600 text-sm mt-4">
                Limited spots available. Apply before the timer runs out!
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Register;