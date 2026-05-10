import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'light' | 'hover';
  as?: keyof JSX.IntrinsicElements;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  variant = 'default',
  as: Component = 'div',
}) => {
  const baseClasses = 'rounded-xl transition-all duration-300';

  const variantClasses = {
    default: 'bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg',
    light: 'bg-white/3 backdrop-blur-lg border border-white/8 shadow-md',
    hover: 'bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-xl hover:border-white/20',
  };

  return (
    <motion.div
      whileHover={variant === 'hover' ? { y: -4 } : {}}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      as={Component}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;