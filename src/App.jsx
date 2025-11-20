import React from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import Courses from './components/Courses';
import Register from './components/Register';
import WhyChooseUs from './components/WhyChooseUs';

function App() {
  return (
    <div className="App">
      <Header />
      <Navigation />
      <Hero />
      <Features />
      <Courses />
      <Register />
      <WhyChooseUs />
    </div>
  );
}

export default App;