import React from 'react';

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  color?: 'blue' | 'green' | 'purple' | 'red' | 'yellow';
}

export default function ProgressBar({ value, max, className = '', color = 'blue' }: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500'
  };

  // Utiliser des classes Tailwind prédéfinies pour éviter les styles inline
  const getWidthClass = (percent: number) => {
    if (percent >= 100) return 'w-full';
    if (percent >= 90) return 'w-[90%]';
    if (percent >= 80) return 'w-[80%]';
    if (percent >= 70) return 'w-[70%]';
    if (percent >= 60) return 'w-[60%]';
    if (percent >= 50) return 'w-[50%]';
    if (percent >= 40) return 'w-[40%]';
    if (percent >= 30) return 'w-[30%]';
    if (percent >= 20) return 'w-[20%]';
    if (percent >= 10) return 'w-[10%]';
    return 'w-0';
  };

  return (
    <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`}>
      <div 
        className={`${colorClasses[color]} h-2 rounded-full transition-all duration-300 ${getWidthClass(percentage)}`}
      ></div>
    </div>
  );
}
