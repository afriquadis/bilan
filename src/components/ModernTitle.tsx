'use client';

interface ModernTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'default' | 'gradient' | 'dark';
  className?: string;
}

export default function ModernTitle({
  title,
  subtitle,
  centered = true,
  size = 'lg',
  variant = 'default',
  className = ''
}: ModernTitleProps) {
  const sizeClasses = {
    sm: 'text-2xl md:text-3xl',
    md: 'text-3xl md:text-4xl',
    lg: 'text-4xl md:text-5xl',
    xl: 'text-5xl md:text-6xl',
    '2xl': 'text-6xl md:text-7xl'
  };

  const variantClasses = {
    default: 'text-gray-900',
    gradient: 'bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent',
    dark: 'text-white'
  };

  const alignment = centered ? 'text-center' : 'text-left';

  return (
    <div className={`${alignment} ${className}`}>
      <h2 className={`${sizeClasses[size]} font-bold leading-tight mb-4 ${variantClasses[variant]}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl text-gray-600 max-w-2xl ${centered ? 'mx-auto' : ''} leading-relaxed`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// Composant de titre spécialisé pour les sections
export function SectionTitle({
  title,
  subtitle,
  centered = true,
  className = ''
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <ModernTitle
      title={title}
      subtitle={subtitle}
      centered={centered}
      size="lg"
      variant="default"
      className={`mb-12 ${className}`}
    />
  );
}

// Composant de titre pour les héros
export function HeroTitle({
  title,
  subtitle,
  className = ''
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <ModernTitle
      title={title}
      subtitle={subtitle}
      centered={true}
      size="2xl"
      variant="gradient"
      className={`mb-8 ${className}`}
    />
  );
}

// Composant de titre pour les fonctionnalités
export function FeatureTitle({
  title,
  subtitle,
  className = ''
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <ModernTitle
      title={title}
      subtitle={subtitle}
      centered={true}
      size="md"
      variant="default"
      className={`mb-8 ${className}`}
    />
  );
}
