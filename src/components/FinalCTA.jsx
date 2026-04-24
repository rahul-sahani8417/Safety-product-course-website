import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import './FinalCTA.css';

const FinalCTA = () => {
  return (
    <section className="final-cta">
      <div className="container">
        <motion.div 
          className="cta-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="cta-icon">
            <ShieldCheck size={48} />
          </div>
          <h2>Equip Your Team. Train Them Better.<br/>Certify Their Safety.</h2>
          <p>Join thousands of companies who trust SafetyPlus for both high-quality protection and vital safety education.</p>
          <a href="#products" className="btn btn-primary cta-btn">Shop Products & Unlock Course</a>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
