import React, { memo } from 'react';
import Link from 'next/link';

interface QuickActionProps {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  gradient: string;
}

const QuickAction = memo(({ href, icon: Icon, label, gradient }: QuickActionProps) => {
  return (
    <Link 
      href={href} 
      className={`bg-white rounded-xl shadow-sm border border-neutral-200 p-6 text-center hover-lift group bg-gradient-to-br ${gradient} text-white`}
    >
      <Icon className="w-8 h-8 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
      <div className="font-semibold">{label}</div>
    </Link>
  );
});

QuickAction.displayName = 'QuickAction';

export default QuickAction;
