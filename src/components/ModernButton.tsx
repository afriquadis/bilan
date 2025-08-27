'use client';

import { ReactNode } from 'react';

interface ModernButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

export default function ModernButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
  fullWidth = false
}: ModernButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none';
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  };

  const variantClasses = {
    primary: 'bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500 shadow-glow hover:shadow-glow',
    secondary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-glow-blue hover:shadow-glow-blue',
    accent: 'bg-green-500 text-white hover:bg-green-600 focus:ring-green-500 shadow-glow hover:shadow-glow',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
    outline: 'bg-transparent border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white focus:ring-orange-500',
    gradient: 'bg-gradient-to-r from-orange-500 to-blue-600 text-white hover:from-orange-600 hover:to-blue-700 focus:ring-orange-500 shadow-glow hover:shadow-glow'
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`;

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// Composant de bouton avec icône
export function IconButton({
  icon,
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = ''
}: {
  icon: ReactNode;
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) {
  return (
    <ModernButton
      variant={variant}
      size={size}
      onClick={onClick}
      className={`gap-3 ${className}`}
    >
      <span className="flex-shrink-0">{icon}</span>
      {children}
    </ModernButton>
  );
}

// Composant de bouton de navigation
export function NavButton({
  children,
  onClick,
  active = false,
  className = ''
}: {
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}) {
  const activeClasses = active 
    ? 'bg-gradient-to-r from-orange-500 to-blue-600 text-white shadow-glow' 
    : 'bg-white/90 text-gray-700 hover:bg-white hover:text-orange-600';

  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${activeClasses} ${className}`}
    >
      {children}
    </button>
  );
}
