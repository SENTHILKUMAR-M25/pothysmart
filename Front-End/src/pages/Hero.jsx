import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Animation variant for floating leaves
  const leafAnimation = {
    animate: {
      y: [0, -10, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative  top-4 w-full max-w-6xl mx-auto h-[320px] overflow-hidden rounded-sm font-sans flex items-center shadow-md">
      
      {/* Background with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://d1sl07a7h3d3fr.cloudfront.net/weblite/Pothysmart/Pothys+hero.png')`, // Placeholder for the blurred farm background
          filter: 'brightness(1.05)' 
        }}
      >
      </div>

    </section>
  );
};

export default Hero;