import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import './FreeCourse.css';

const FreeCourse = () => {
  const modules = [
    "Helmet Safety",
    "Footwear Safety",
    "Gloves Protection",
    "Respiratory Safety",
    "First Aid Basics",
    "Workplace Safety Protocols"
  ];

  return (
    <section className="free-course" id="free-course">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Your Free Course Starts After Purchase.</h2>
          <p className="section-subtitle">Comprehensive training modules to ensure maximum safety compliance.</p>
        </div>

        <div className="modules-grid">
          {modules.map((mod, index) => (
            <motion.div 
              key={index}
              className="module-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <div className="module-icon">
                <Play size={20} />
              </div>
              <div className="module-info">
                <span className="module-label">Module {index + 1}</span>
                <h4 className="module-title">{mod}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FreeCourse;
