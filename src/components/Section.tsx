'use client';

import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'gradient' | 'primary' | 'secondary' | 'accent';
  padding?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  container?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl' | 'full';
  centered?: boolean;
  id?: string;
}

export default function Section({
  children,
  className = '',
  background = 'white',
  padding = 'lg',
  container = true,
  maxWidth = '7xl',
  centered = true,
  id
}: SectionProps) {
  const backgroundClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    gradient: 'bg-gradient-to-br from-white via-gray-50 to-white',
    primary: 'bg-gradient-to-br from-primary-50 via-primary-100 to-white',
    secondary: 'bg-gradient-to-br from-secondary-50 via-secondary-100 to-white',
    accent: 'bg-gradient-to-br from-accent-50 via-accent-100 to-white'
  };

  const paddingClasses = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16',
    xl: 'py-20',
    '2xl': 'py-24'
  };

  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full'
  };

  const containerClasses = container ? `px-6 ${maxWidthClasses[maxWidth]} ${centered ? 'mx-auto' : ''}` : '';

  return (
    <section
      id={id}
      className={`${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`}
    >
      {container ? (
        <div className={containerClasses}>
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}

// Variantes de section prédéfinies
export function HeroSection({ children, className = '', ...props }: Omit<SectionProps, 'background' | 'padding'>) {
  return (
    <Section
      background="gradient"
      padding="2xl"
      className={`text-center relative overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </Section>
  );
}

export function FeaturesSection({ children, className = '', ...props }: Omit<SectionProps, 'background' | 'padding'>) {
  return (
    <Section
      background="gray"
      padding="xl"
      className={className}
      {...props}
    >
      {children}
    </Section>
  );
}

export function StatsSection({ children, className = '', ...props }: Omit<SectionProps, 'background' | 'padding'>) {
  return (
    <Section
      background="white"
      padding="xl"
      className={className}
      {...props}
    >
      {children}
    </Section>
  );
}

export function CTASection({ children, className = '', ...props }: Omit<SectionProps, 'background' | 'padding'>) {
  return (
    <Section
      background="primary"
      padding="xl"
      className={`text-center ${className}`}
      {...props}
    >
      {children}
    </Section>
  );
}
