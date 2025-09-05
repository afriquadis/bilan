'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ModernCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  hover?: boolean;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

const ModernCard: React.FC<ModernCardProps> = ({
  children,
  className = '',
  variant = 'default',
  hover = false,
  onClick,
  loading = false,
  disabled = false
}) => {
  const baseClasses = 'rounded-xl transition-all duration-300';
  
  const variantClasses = {
    default: 'bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700',
    elevated: 'bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700',
    outlined: 'bg-transparent border-2 border-gray-200 dark:border-gray-700',
    glass: 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50'
  };

  const hoverClasses = hover && !disabled ? 'hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1' : '';
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';
  const clickableClasses = onClick && !disabled ? 'cursor-pointer' : '';

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${disabledClasses} ${clickableClasses} ${className}`}
      onClick={disabled ? undefined : onClick}
      whileHover={hover && !disabled ? { scale: 1.02, y: -4 } : undefined}
      whileTap={onClick && !disabled ? { scale: 0.98 } : undefined}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {loading ? (
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
          </div>
        </div>
      ) : (
        children
      )}
    </motion.div>
  );
};

// Composant de carte avec image
interface ImageCardProps extends ModernCardProps {
  image: string;
  title: string;
  subtitle?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  badge?: string;
  badgeColor?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
}

export const ImageCard: React.FC<ImageCardProps> = ({
  image,
  title,
  subtitle,
  description,
  action,
  badge,
  badgeColor = 'primary',
  ...props
}) => {
  const badgeColors = {
    primary: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200',
    secondary: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200',
    error: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'
  };

  return (
    <ModernCard {...props}>
      <div className="relative overflow-hidden">
        {/* Image */}
        <div className="relative h-48 bg-gray-200 dark:bg-gray-700">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          {badge && (
            <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${badgeColors[badgeColor]}`}>
              {badge}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {subtitle}
            </p>
          )}
          {description && (
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {description}
            </p>
          )}
          {action && (
            <motion.button
              onClick={action.onClick}
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-2 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-green-700 transition-all duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {action.label}
            </motion.button>
          )}
        </div>
      </div>
    </ModernCard>
  );
};

// Composant de carte de statistiques
interface StatsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon?: React.ComponentType<{ className?: string }>;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  color = 'blue'
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    green: 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400',
    purple: 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
    orange: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400',
    red: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
  };

  return (
    <ModernCard variant="elevated" hover>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {title}
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {value}
            </p>
            {change && (
              <div className="flex items-center mt-2">
                <span className={`text-xs font-medium ${
                  change.type === 'increase' 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {change.type === 'increase' ? '+' : '-'}{Math.abs(change.value)}%
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                  vs mois dernier
                </span>
              </div>
            )}
          </div>
          {Icon && (
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
              <Icon className="w-6 h-6" />
            </div>
          )}
        </div>
      </div>
    </ModernCard>
  );
};

export default ModernCard;
