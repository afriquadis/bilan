import React, { memo } from 'react';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  category: {
    name: string;
    icon: string;
    count: string;
    color: string;
    description: string;
  };
  index: number;
}

const CategoryCard = memo(({ category, index }: CategoryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 text-center hover-lift cursor-pointer group "
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div 
        className={`w-16 h-16 bg-gradient-to-br from-${category.color}-100 to-${category.color}-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
        whileHover={{ rotate: 5 }}
      >
        <span className="text-3xl">{category.icon}</span>
      </motion.div>
      <h3 className="text-sm font-semibold text-neutral-900 mb-1">
        {category.name}
      </h3>
      <p className="text-xs text-neutral-500 mb-2">{category.description}</p>
      <span className="text-xs font-medium text-neutral-400">{category.count} symptômes</span>
    </motion.div>
  );
});

CategoryCard.displayName = 'CategoryCard';

export default CategoryCard;
