// src/pages/Home.js
import React from 'react';
import Header from '../components/Header';        // Import from components
import Hero from '../components/Hero';           // Import from components  
import Features from '../components/Features';   // Import from components
import Courses from '../components/Courses';     // Import from components
import Register from '../components/Register';   // Import from components
import WhyChooseUs from '../components/WhyChooseUs'; // Import from components

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Features />
      <Courses />
      <Register />
      <WhyChooseUs />
    </div>
  );
};

export default Home;