import React from 'react';
import { motion } from 'framer-motion';
import './SafetyChallenge.css';

const SafetyChallenge = () => {
  return (
    <section className="safety-challenge" id="about">
      <div className="container">
        <div className="challenge-grid">
          <motion.div 
            className="challenge-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Safety Gear Only Works When People Know How to Use It.</h2>
            <p className="challenge-desc">
              Many companies buy PPE, but workers often miss correct fitting, inspection, maintenance, and usage training. SafetyPlus connects product purchase with practical training, so every customer receives both protection and knowledge.
            </p>
            
            <div className="stats-container">
              <div className="stat-item">
                <h4>6</h4>
                <p>Training Modules</p>
              </div>
              <div className="stat-item">
                <h4>1000+</h4>
                <p>Safety Products</p>
              </div>
              <div className="stat-item">
                <h4>80%</h4>
                <p>Better Safety Awareness</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="challenge-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="visual-wrapper">
              <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80" alt="Safety training session in industrial environment" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SafetyChallenge;
