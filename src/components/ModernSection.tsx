'use client';

import { ReactNode } from 'react';

interface ModernSectionProps {
  children: ReactNode;
  className?: string;
  background?: 'default' | 'gradient' | 'glass' | 'dark';
  padding?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  container?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  centered?: boolean;
}

export default function ModernSection({
  children,
  className = '',
  background = 'default',
  padding = 'lg',
  container = true,
  maxWidth = 'xl',
  centered = true
}: ModernSectionProps) {
  const backgroundClasses = {
    default: 'bg-white',
    gradient: 'bg-gradient-to-br from-orange-50 via-orange-100 to-blue-50',
    glass: 'bg-white/80 backdrop-blur-sm',
    dark: 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white'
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
    full: 'max-w-full'
  };

  const classes = `${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`;
  const containerClasses = container ? `container mx-auto px-4 ${maxWidthClasses[maxWidth]} ${centered ? 'text-center' : ''}` : '';

  return (
    <section className={classes}>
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

// Variantes prédéfinies
export function HeroSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <ModernSection
      background="gradient"
      padding="2xl"
      className={`relative overflow-hidden ${className}`}
    >
      {/* Effet de fond animé */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 via-orange-300/20 to-blue-400/20 animate-gradient-shift" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <div className="relative z-10">
        {children}
      </div>
    </ModernSection>
  );
}

export function FeaturesSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <ModernSection
      background="default"
      padding="xl"
      className={className}
    >
      {children}
    </ModernSection>
  );
}

export function StatsSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <ModernSection
      background="gradient"
      padding="xl"
      className={className}
    >
      {children}
    </ModernSection>
  );
}

export function CTASection({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <ModernSection
      background="dark"
      padding="xl"
      className={className}
    >
      {children}
    </ModernSection>
  );
}
