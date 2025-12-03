import React, { memo } from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  feature: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
    gradient: string;
  };
  index: number;
}

const FeatureCard = memo(({ feature, index }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-sm border border-neutral-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200 p-6"
    >
      <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4`}>
        <feature.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 mb-2">{feature.title}</h3>
      <p className="text-neutral-600 text-sm">{feature.description}</p>
    </motion.div>
  );
});

FeatureCard.displayName = 'FeatureCard';

export default FeatureCard;
