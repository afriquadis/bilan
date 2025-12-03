import React, { memo } from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  stat: {
    label: string;
    value: string;
    trend: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
  };
  index: number;
}

const StatCard = memo(({ stat, index }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-sm border border-neutral-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200 p-6 "
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
          <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
        </div>
        <span className={`text-xs font-medium text-${stat.color}-600 bg-${stat.color}-100 px-2 py-1 rounded-full`}>
          {stat.trend}
        </span>
      </div>
      <div className="text-2xl font-bold text-neutral-900 mb-1">{stat.value}</div>
      <div className="text-sm text-neutral-600">{stat.label}</div>
    </motion.div>
  );
});

StatCard.displayName = 'StatCard';

export default StatCard;
