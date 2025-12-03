'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BeakerIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useMode } from '@/hooks/useMode';

interface ModeIndicatorProps {
  feature?: string;
  className?: string;
}

export default function ModeIndicator({ feature = 'Fonctionnalité', className = '' }: ModeIndicatorProps) {
  const { isDemoMode } = useMode();

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-4 right-4 z-50 ${className}`}
    >
      <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg shadow-lg backdrop-blur-sm ${
        isDemoMode 
          ? 'bg-blue-500/90 text-white' 
          : 'bg-orange-500/90 text-white'
      }`}>
        <motion.div
          animate={{ rotate: isDemoMode ? 0 : 180 }}
          transition={{ duration: 0.3 }}
        >
          {isDemoMode ? (
            <BeakerIcon className="w-4 h-4" />
          ) : (
            <ShieldCheckIcon className="w-4 h-4" />
          )}
        </motion.div>
        <span className="text-xs font-medium">
          {isDemoMode ? 'Démo' : 'Réel'}
        </span>
      </div>
    </motion.div>
  );
}