'use client';

import { ReactNode } from 'react';

interface ModernCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'gradient' | 'glass' | 'elevated';
  onClick?: () => void;
}

export default function ModernCard({
  children,
  className = '',
  variant = 'default',
  onClick
}: ModernCardProps) {
  const baseClasses = 'relative overflow-hidden rounded-2xl transition-all duration-300 transform hover:scale-105';
  
  const variantClasses = {
    default: 'bg-white shadow-soft border border-gray-100 hover:shadow-medium',
    gradient: 'bg-gradient-to-br from-orange-400 via-orange-500 to-blue-600 text-white shadow-glow',
    glass: 'bg-white/20 backdrop-blur-md border border-white/30 shadow-soft',
    elevated: 'bg-white shadow-large border border-gray-100 hover:shadow-glow-blue'
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <div className={classes} onClick={onClick}>
      {/* Effet de brillance subtil */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
      
      {/* Contenu */}
      <div className="relative z-10 p-6">
        {children}
      </div>
      
      {/* Bordure animée pour le variant gradient */}
      {variant === 'gradient' && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-400 to-blue-600 opacity-20 blur-xl animate-pulse-gentle" />
      )}
    </div>
  );
}

// Composant de carte spécialisée pour les fonctionnalités
export function FeatureCard({
  icon,
  title,
  description,
  className = ''
}: {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <ModernCard variant="elevated" className={`text-center ${className}`}>
      <div className="mb-4 flex justify-center">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-glow">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </ModernCard>
  );
}

// Composant de carte pour les statistiques
export function StatCard({
  value,
  label,
  icon,
  className = ''
}: {
  value: string;
  label: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <ModernCard variant="gradient" className={`text-center ${className}`}>
      {icon && (
        <div className="mb-3 flex justify-center text-3xl opacity-80">
          {icon}
        </div>
      )}
      <div className="text-4xl font-bold mb-2">{value}</div>
      <div className="text-sm opacity-90">{label}</div>
    </ModernCard>
  );
}
