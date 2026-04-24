import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Purchase Safety Gear. <br/>
            <span className="text-red">Get Certified for Free.</span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Every SafetyPlus product unlocks a practical safety certification course — helping your team use the right gear, the right way.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a href="#products" className="btn btn-primary">Shop Safety Products</a>
            <a href="#free-course" className="btn btn-secondary">See Free Course</a>
          </motion.div>

          <motion.div 
            className="hero-trust"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="trust-item">
              <CheckCircle size={16} />
              <span>30 Day Returns</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={16} />
              <span>Free Delivery Over £200</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={16} />
              <span>Free Safety Course Included</span>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-wrapper">
            <img src="/assets/hero-worker.png" alt="Industrial safety worker wearing premium PPE" />
            <div className="overlay"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
