import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  variant?: 'glass' | 'glass-smooth' | 'glass-liquid';
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  hover = true,
  padding = 'md',
  variant = 'glass'
}) => {
  const paddingClasses = {
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8'
  };

  return (
    <div
      className={cn(
        'transition-all duration-300 ease-in-out',
        hover && 'hover:shadow-lg hover:-translate-y-1',
        variant === 'glass' && 'glass',
        variant === 'glass-smooth' && 'glass-smooth',
        variant === 'glass-liquid' && 'glass-liquid',
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
};
