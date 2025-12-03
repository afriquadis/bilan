'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// Interface pour les props communes
interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

// Composant Card moderne
interface CardProps extends BaseProps {
  variant?: 'default' | 'elevated' | 'outlined';
  hover?: boolean;
}

export function Card({ 
  children, 
  className, 
  variant = 'default', 
  hover = true 
}: CardProps) {
  const variants = {
    default: 'bg-white border border-neutral-200',
    elevated: 'bg-white shadow-lg border border-neutral-200',
    outlined: 'bg-transparent border-2 border-neutral-200'
  };

  return (
    <div 
      className={cn(
        'rounded-xl transition-all duration-200',
        variants[variant],
        hover && 'hover:shadow-md hover:-translate-y-1',
        className
      )}
    >
      {children}
    </div>
  );
}

// Composant CardBody
export function CardBody({ children, className }: BaseProps) {
  return (
    <div className={cn('p-6', className)}>
      {children}
    </div>
  );
}

// Composant CardHeader
export function CardHeader({ children, className }: BaseProps) {
  return (
    <div className={cn('px-6 py-4 border-b border-neutral-200', className)}>
      {children}
    </div>
  );
}

// Composant CardFooter
export function CardFooter({ children, className }: BaseProps) {
  return (
    <div className={cn('px-6 py-4 border-t border-neutral-200', className)}>
      {children}
    </div>
  );
}

// Composant Button moderne
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export function Button({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md', 
  loading = false,
  icon,
  iconPosition = 'left',
  disabled,
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500 shadow-sm hover:shadow-md',
    secondary: 'bg-secondary-500 text-white hover:bg-secondary-600 focus:ring-secondary-500 shadow-sm hover:shadow-md',
    outline: 'border border-neutral-300 text-neutral-700 hover:bg-neutral-50 focus:ring-primary-500',
    ghost: 'text-neutral-700 hover:bg-neutral-100 focus:ring-primary-500',
    danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500 shadow-sm hover:shadow-md'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...(props as any)}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      
      {!loading && icon && iconPosition === 'left' && (
        <span className="mr-2">{icon}</span>
      )}
      
      {children}
      
      {!loading && icon && iconPosition === 'right' && (
        <span className="ml-2">{icon}</span>
      )}
    </motion.button>
  );
}

// Composant Input moderne
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export function Input({ 
  label, 
  error, 
  helperText, 
  icon, 
  iconPosition = 'left',
  className,
  ...props 
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && iconPosition === 'left' && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-neutral-400">{icon}</span>
          </div>
        )}
        
        <input
          className={cn(
            'w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200',
            icon && iconPosition === 'left' && 'pl-10',
            icon && iconPosition === 'right' && 'pr-10',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          {...props}
        />
        
        {icon && iconPosition === 'right' && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-neutral-400">{icon}</span>
          </div>
        )}
      </div>
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="mt-1 text-sm text-neutral-500">{helperText}</p>
      )}
    </div>
  );
}

// Composant Badge moderne
interface BadgeProps extends BaseProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
}

export function Badge({ 
  children, 
  className, 
  variant = 'default', 
  size = 'md' 
}: BadgeProps) {
  const variants = {
    default: 'bg-neutral-100 text-neutral-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800'
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <span 
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}

// Composant Avatar moderne
interface AvatarProps extends BaseProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fallback?: string;
}

export function Avatar({ 
  src, 
  alt, 
  size = 'md', 
  fallback, 
  className 
}: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl'
  };

  return (
    <div className={cn(
      'relative inline-flex items-center justify-center rounded-full bg-primary-500 text-white font-medium',
      sizes[size],
      className
    )}>
      {src ? (
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full rounded-full object-cover"
        />
      ) : (
        <span>{fallback || '?'}</span>
      )}
    </div>
  );
}

// Composant Divider moderne
interface DividerProps extends BaseProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'dashed' | 'dotted';
}

export function Divider({ 
  className, 
  orientation = 'horizontal', 
  variant = 'default' 
}: DividerProps) {
  const variants = {
    default: 'border-solid',
    dashed: 'border-dashed',
    dotted: 'border-dotted'
  };

  if (orientation === 'vertical') {
    return (
      <div 
        className={cn(
          'h-full w-px border-l border-neutral-200',
          variants[variant],
          className
        )}
      />
    );
  }

  return (
    <hr 
      className={cn(
        'border-t border-neutral-200',
        variants[variant],
        className
      )}
    />
  );
}

// Composant Skeleton moderne
interface SkeletonProps extends BaseProps {
  width?: string;
  height?: string;
  rounded?: boolean;
}

export function Skeleton({ 
  className, 
  width = 'w-full', 
  height = 'h-4', 
  rounded = true 
}: SkeletonProps) {
  return (
    <div 
      className={cn(
        'animate-pulse bg-neutral-200',
        width,
        height,
        rounded && 'rounded',
        className
      )}
    />
  );
}

// Composant Container moderne
interface ContainerProps extends BaseProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function Container({ 
  children, 
  className, 
  size = 'md' 
}: ContainerProps) {
  const sizes = {
    sm: 'max-w-3xl',
    md: 'max-w-7xl',
    lg: 'max-w-8xl',
    xl: 'max-w-9xl',
    full: 'max-w-full'
  };

  return (
    <div className={cn('mx-auto px-4 sm:px-6 lg:px-8', sizes[size], className)}>
      {children}
    </div>
  );
}

// Composant Section moderne
interface SectionProps extends BaseProps {
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'default' | 'muted' | 'primary' | 'secondary';
}

export function Section({ 
  children, 
  className, 
  spacing = 'md', 
  background = 'default' 
}: SectionProps) {
  const spacings = {
    sm: 'py-8 sm:py-12',
    md: 'py-12 sm:py-16 lg:py-20',
    lg: 'py-16 sm:py-20 lg:py-24',
    xl: 'py-20 sm:py-24 lg:py-32'
  };

  const backgrounds = {
    default: 'bg-white',
    muted: 'bg-neutral-50',
    primary: 'bg-primary-50',
    secondary: 'bg-secondary-50'
  };

  return (
    <section className={cn(
      spacings[spacing],
      backgrounds[background],
      className
    )}>
      {children}
    </section>
  );
}

// Composant Grid moderne
interface GridProps extends BaseProps {
  cols?: 1 | 2 | 3 | 4 | 5 | 6;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Grid({ 
  children, 
  className, 
  cols = 3, 
  gap = 'md' 
}: GridProps) {
  const colsClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
    6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
  };

  const gaps = {
    sm: 'gap-2',
    md: 'gap-4 sm:gap-6 lg:gap-8',
    lg: 'gap-6 sm:gap-8 lg:gap-10',
    xl: 'gap-8 sm:gap-10 lg:gap-12'
  };

  return (
    <div className={cn(
      'grid',
      colsClasses[cols],
      gaps[gap],
      className
    )}>
      {children}
    </div>
  );
}

// Hook pour les animations
export function useAnimation() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5 }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5 }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3 }
  };

  return {
    fadeInUp,
    fadeInLeft,
    fadeInRight,
    scaleIn
  };
}

export default {
  Card,
  CardBody,
  CardHeader,
  CardFooter,
  Button,
  Input,
  Badge,
  Avatar,
  Divider,
  Skeleton,
  Container,
  Section,
  Grid,
  useAnimation
};
