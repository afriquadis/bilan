import React, { memo } from 'react';
import { motion } from 'framer-motion';

interface HealthTipProps {
  tip: {
    icon: string;
    text: string;
  };
  index: number;
}

const HealthTip = memo(({ tip, index }: HealthTipProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="flex items-center space-x-3 p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors duration-200"
    >
      <span className="text-2xl">{tip.icon}</span>
      <span className="text-neutral-700 font-medium">{tip.text}</span>
    </motion.div>
  );
});

HealthTip.displayName = 'HealthTip';

export default HealthTip;
