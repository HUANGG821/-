import React from 'react';
import { motion } from 'motion/react';

export const LegalScaleAnimation = () => {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
      {/* Neural Network Background */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 400">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#C5A059', stopOpacity: 0.2 }} />
            <stop offset="100%" style={{ stopColor: '#C5A059', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        
        {/* Nodes */}
        {[...Array(15)].map((_, i) => (
          <circle
            key={`node-${i}`}
            cx={100 + Math.random() * 600}
            cy={50 + Math.random() * 300}
            r="2"
            fill="#C5A059"
          />
        ))}
        
        {/* Connections with flow animation */}
        <path
          d="M 150 100 Q 400 50 650 100"
          fill="none"
          stroke="url(#grad1)"
          strokeWidth="1"
          className="animate-flow"
        />
        <path
          d="M 150 300 Q 400 350 650 300"
          fill="none"
          stroke="url(#grad1)"
          strokeWidth="1"
          className="animate-flow"
          style={{ animationDelay: '1s' }}
        />
        <path
          d="M 100 200 L 700 200"
          fill="none"
          stroke="url(#grad1)"
          strokeWidth="1"
          className="animate-flow"
          style={{ animationDelay: '0.5s' }}
        />
      </svg>

      {/* Dynamic Legal Scale */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <svg width="300" height="300" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Base */}
          <rect x="95" y="40" width="10" height="120" fill="#C5A059" />
          <rect x="70" y="160" width="60" height="10" rx="2" fill="#C5A059" />
          
          {/* Beam */}
          <motion.g
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: '100px', originY: '50px' }}
          >
            <rect x="30" y="45" width="140" height="6" rx="3" fill="#C5A059" />
            
            {/* Left Pan */}
            <g transform="translate(30, 50)">
              <line x1="0" y1="0" x2="-15" y2="40" stroke="#C5A059" strokeWidth="2" />
              <line x1="0" y1="0" x2="15" y2="40" stroke="#C5A059" strokeWidth="2" />
              <path d="M -25 40 Q 0 60 25 40" fill="#C5A059" opacity="0.6" />
            </g>
            
            {/* Right Pan */}
            <g transform="translate(170, 50)">
              <line x1="0" y1="0" x2="-15" y2="40" stroke="#C5A059" strokeWidth="2" />
              <line x1="0" y1="0" x2="15" y2="40" stroke="#C5A059" strokeWidth="2" />
              <path d="M -25 40 Q 0 60 25 40" fill="#C5A059" opacity="0.6" />
            </g>
          </motion.g>

          {/* Glowing Center */}
          <circle cx="100" cy="50" r="8" fill="#C5A059" />
          <motion.circle 
            cx="100" cy="50" r="12" 
            stroke="#C5A059" 
            strokeWidth="1"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      </motion.div>
    </div>
  );
};
