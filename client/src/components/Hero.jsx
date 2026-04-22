import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ onBookService }) => {
  return (
    <section className="relative bg-id-white overflow-hidden py-24 md:py-32">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <svg fill="none" viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-primary-dark">
          <path d="M0 100 C 20 0 50 0 100 100 Z" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-primary-dark tracking-tight leading-tight mb-6">
              From Ghost <br className="hidden md:block"/> to <span className="text-accent-cyan">Giant.</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-id-grey/80 mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            Engineering high-performance digital domains through precision design and full-stack architecture. We build systems that dominate.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <button 
              onClick={onBookService}
              className="bg-primary-dark text-id-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-mid-teal transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Launch Your Project
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
