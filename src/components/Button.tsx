'use client';

import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  onClick,
  className = '',
  type = 'button',
  fullWidth = false,
  rounded = 'xl'
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden transform-gpu';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-[#4f46e5] via-[#a855f7] to-[#06b6d4] text-white hover:from-[#4338ca] hover:via-[#9333ea] hover:to-[#0891b2] focus:ring-[#7c3aed] shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 rounded-full',
    secondary: 'bg-white/90 backdrop-blur-md text-gray-800 border border-gray-200 hover:border-[#7c3aed] hover:text-[#7c3aed] hover:shadow-lg focus:ring-[#7c3aed] transform hover:scale-105 transition-all duration-300 rounded-full',
    accent: 'bg-gradient-to-r from-[#f59e0b] via-[#ec4899] to-[#7c3aed] text-white hover:from-[#d97706] hover:via-[#db2777] hover:to-[#6d28d9] focus:ring-[#f59e0b] shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 rounded-full',
    ghost: 'text-gray-600 hover:text-[#7c3aed] hover:bg-[#7c3aed]/10 focus:ring-[#7c3aed] transform hover:scale-105 transition-all duration-300 rounded-full',
    outline: 'border-2 border-[#7c3aed] text-[#7c3aed] hover:bg-[#7c3aed]/10 hover:border-[#6d28d9] focus:ring-[#7c3aed] transform hover:scale-105 transition-all duration-300 rounded-full',
    danger: 'bg-gradient-to-r from-[#ec4899] to-[#dc2626] text-white hover:from-[#db2777] hover:to-[#b91c1c] focus:ring-[#ec4899] shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 rounded-full',
    success: 'bg-gradient-to-r from-[#22d3ee] via-[#06b6d4] to-[#0891b2] text-white hover:from-[#06b6d4] hover:via-[#0891b2] hover:to-[#0e7490] focus:ring-[#22d3ee] shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 rounded-full'
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm gap-1.5',
    md: 'px-4 py-2.5 text-base gap-2',
    lg: 'px-6 py-3 text-lg gap-2.5',
    xl: 'px-8 py-4 text-xl gap-3'
  };

  const roundedClasses = {
    sm: 'rounded-md',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    full: 'rounded-full'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${roundedClasses[rounded]} ${widthClass} ${className} hover:scale-105 active:scale-95`}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 rounded-xl">
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      
      <span className={`flex items-center ${sizeClasses[size].split(' ').pop()} ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {icon && <span className="flex-shrink-0">{icon}</span>}
        <span>{children}</span>
      </span>
      
      {/* Shimmer effect for primary buttons */}
      {(variant === 'primary' || variant === 'accent') && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 hover:opacity-20 transition-opacity duration-500 -skew-x-12 animate-shimmer"></div>
      )}
      
      {/* Glow pulse for interactive feedback */}
      <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r from-white/20 via-transparent to-white/20"></div>
    </button>
  );
}

// Button variants for common use cases
export const PrimaryButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button variant="primary" {...props} />
);

export const SecondaryButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button variant="secondary" {...props} />
);

export const AccentButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button variant="accent" {...props} />
);

export const GhostButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button variant="ghost" {...props} />
);

export const IconButton = ({ icon, ...props }: ButtonProps & { icon: ReactNode }) => (
  <Button 
    variant="ghost" 
    size="sm" 
    rounded="full" 
    className="!p-2 aspect-square" 
    {...props}
  >
    {icon}
  </Button>
);
