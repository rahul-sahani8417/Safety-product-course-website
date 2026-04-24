import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sanjay Kumar",
      role: "Construction Site Manager",
      text: "The quality of the PPE is outstanding, but the free certification course is what makes SafetyPlus different. My entire team is now certified and more aware of worksite hazards.",
      rating: 5
    },
    {
      name: "Soni Singh",
      role: "Industrial Safety Officer",
      text: "We switched to SafetyPlus for our warehouse staff. The boots are durable, and the mandatory training modules reduced our minor incident rate by 30% in just two months.",
      rating: 5
    },
    {
      name: "Vinay Raj",
      role: "Warehouse Supervisor",
      text: "It's rare to find a brand that cares about what happens after you buy the product. The gear fits perfectly and the training videos were clear, practical, and easy to follow.",
      rating: 5
    }
  ];

  return (
    <section className="testimonials bg-light">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Trusted by Professionals</h2>
          <p className="section-subtitle">See how our combined product and training approach helps real teams.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testi, index) => (
            <motion.div 
              key={index}
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="stars">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className="testimonial-text">"{testi.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testi.name.charAt(0)}
                </div>
                <div className="author-info">
                  <h4>{testi.name}</h4>
                  <span>{testi.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
