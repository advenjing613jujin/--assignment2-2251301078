import React from 'react';
import { cn } from '@/lib/utils';

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  gradient?: boolean;
  loading?: boolean;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  children,
  className,
  variant = 'default',
  size = 'md',
  gradient = false,
  loading = false,
  disabled,
  ...props
}) => {
  const baseClasses = 'glass-button transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400/50';

  const variantClasses = {
    default: '',
    primary: 'text-white bg-blue-500 hover:bg-blue-600',
    secondary: 'border-2 border-gray-300'
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        gradient && 'bg-gradient-to-r from-blue-400 to-blue-600 text-white',
        loading && 'opacity-70 cursor-not-allowed',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
};
