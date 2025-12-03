'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  rounded?: boolean | string;
  animate?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '1rem',
  className = '',
  rounded = false,
  animate = true
}) => {
  const baseClasses = 'bg-gradient-to-r from-neutral-200 via-neutral-300 to-neutral-200 dark:from-neutral-700 dark:via-neutral-600 dark:to-neutral-700';
  const roundedClasses = typeof rounded === 'string' ? `rounded-${rounded}` : rounded ? 'rounded-md' : '';
  const animationClasses = animate ? 'animate-shimmer' : '';

  return (
    <div
      className={`${baseClasses} ${roundedClasses} ${animationClasses} ${className}`}
      style={{ width, height }}
    />
  );
};

export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({ 
  lines = 1, 
  className = '' 
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          width={i === lines - 1 ? '75%' : '100%'}
          height="1rem"
          animate={true}
        />
      ))}
    </div>
  );
};

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`p-6 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 ${className}`}>
      <Skeleton width="60%" height="1.5rem" className="mb-4" rounded="md" />
      <SkeletonText lines={3} className="mb-4" />
      <div className="flex gap-2 mt-4">
        <Skeleton width="100px" height="2rem" rounded="md" />
        <Skeleton width="100px" height="2rem" rounded="md" />
      </div>
    </div>
  );
};

export const SkeletonAvatar: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <Skeleton
      width={sizeClasses[size]}
      height={sizeClasses[size]}
      className="rounded-full"
    />
  );
};

export const SkeletonButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <Skeleton
      width="120px"
      height="40px"
      rounded="md"
      className={className}
    />
  );
};

export const SkeletonTable: React.FC<{ rows?: number; cols?: number; className?: string }> = ({
  rows = 5,
  cols = 4,
  className = ''
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {/* Header */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} height="1rem" rounded="md" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} height="1rem" rounded="md" />
          ))}
        </div>
      ))}
    </div>
  );
};

export const SkeletonList: React.FC<{ items?: number; className?: string }> = ({
  items = 5,
  className = ''
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <SkeletonAvatar size="md" />
          <div className="flex-1 space-y-2">
            <Skeleton width="40%" height="1rem" />
            <Skeleton width="80%" height="0.875rem" />
          </div>
        </div>
      ))}
    </div>
  );
};

export const SkeletonDiagnosticCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6 space-y-4">
      <div className="flex items-center gap-4">
        <Skeleton width="60px" height="60px" rounded="md" />
        <div className="flex-1 space-y-2">
          <Skeleton width="70%" height="1.25rem" rounded="md" />
          <Skeleton width="40%" height="1rem" rounded="md" />
        </div>
      </div>
      <SkeletonText lines={2} />
      <div className="flex gap-2">
        <Skeleton width="80px" height="1.5rem" rounded="full" />
        <Skeleton width="80px" height="1.5rem" rounded="full" />
      </div>
    </div>
  );
};

export const SkeletonDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
};

export default Skeleton;

