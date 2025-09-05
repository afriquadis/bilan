'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ModernSectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'gradient' | 'transparent';
  padding?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  container?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl' | 'full';
  animate?: boolean;
  delay?: number;
}

const ModernSection: React.FC<ModernSectionProps> = ({
  children,
  className = '',
  background = 'white',
  padding = 'lg',
  container = true,
  maxWidth = '7xl',
  animate = true,
  delay = 0
}) => {
  const backgroundClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    gradient: 'bg-gradient-to-br from-gray-50 to-gray-100',
    transparent: 'bg-transparent'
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

  const sectionContent = (
    <div className={`${container ? `${maxWidthClasses[maxWidth]} mx-auto px-4 sm:px-6 lg:px-8` : ''}`}>
      {children}
    </div>
  );

  if (!animate) {
    return (
      <section className={`${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`}>
        {sectionContent}
      </section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      className={`${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`}
    >
      {sectionContent}
    </motion.section>
  );
};

export default ModernSection;

// Variantes prédéfinies
export function HeroSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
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

export function FeaturesSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <ModernSection
      background="white"
      padding="xl"
      className={className}
    >
      {children}
    </ModernSection>
  );
}

export function StatsSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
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

export function CTASection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <ModernSection
      background="transparent"
      padding="xl"
      className={className}
    >
      {children}
    </ModernSection>
  );
}
