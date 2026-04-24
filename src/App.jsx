import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueStrip from './components/ValueStrip';
import Categories from './components/Categories';
import FunnelSteps from './components/FunnelSteps';
import SafetyChallenge from './components/SafetyChallenge';
import ProductShowcase from './components/ProductShowcase';
import FreeCourse from './components/FreeCourse';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <ValueStrip />
      <Categories />
      <FunnelSteps />
      <SafetyChallenge />
      <ProductShowcase />
      <FreeCourse />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
