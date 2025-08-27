import React from 'react';

interface AfriquadisLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showText?: boolean;
}

const AfriquadisLogo: React.FC<AfriquadisLogoProps> = ({ 
  size = 'md', 
  className = '', 
  showText = true 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Orange avec A */}
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg`}>
        <span className="text-white font-bold text-lg">A</span>
      </div>
      
      {/* Texte AFRIQUADIS */}
      {showText && (
        <span className={`font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600 ${textSizeClasses[size]}`}>
          AFRIQUADIS
        </span>
      )}
    </div>
  );
};

export default AfriquadisLogo;
