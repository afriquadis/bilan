'use client';

import { useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

export default function Logo({ 
  size = 'md', 
  animated = true, 
  className = '' 
}: LogoProps) {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
    xl: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl'
  };

  return (
    <div
      className={`${sizeClasses[size]} bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/50 ${
        animated ? 'hover:scale-110' : ''
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span 
        className={`${textSizes[size]} text-white font-bold transition-all duration-300 ${
          isHovered ? 'scale-110' : ''
        }`}
      >
        A
      </span>
      
      {/* Effet de brillance */}
      {animated && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 hover:opacity-20 transition-opacity duration-500 -skew-x-12 rounded-full"></div>
      )}
      
      {/* Effet de particules */}
      {animated && isHovered && (
        <>
          <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-accent-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.6s' }}></div>
        </>
      )}
    </div>
  );
}


