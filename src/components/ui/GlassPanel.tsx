import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { X } from 'lucide-react';

interface GlassPanelProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose?: () => void;
  position?: 'left' | 'right' | 'bottom';
  title?: string;
  className?: string;
  size?: 'compact' | 'normal' | 'large';
}

const positionStyles = {
  left: 'left-0 top-0 bottom-0 h-full',
  right: 'right-0 top-0 bottom-0 h-full',
  bottom: 'left-0 right-0 bottom-0 w-full',
};

const sizeStyles = {
  compact: {
    left: 'w-80',
    right: 'w-80',
    bottom: 'h-64',
  },
  normal: {
    left: 'w-96',
    right: 'w-96',
    bottom: 'h-80',
  },
  large: {
    left: 'w-[480px]',
    right: 'w-[480px]',
    bottom: 'h-96',
  },
};

export function GlassPanel({
  children,
  isOpen,
  onClose,
  position = 'right',
  title,
  className,
  size = 'normal',
}: GlassPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{
              opacity: 0,
              x: position === 'left' ? -100 : position === 'right' ? 100 : 0,
              y: position === 'bottom' ? 100 : 0,
            }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{
              opacity: 0,
              x: position === 'left' ? -100 : position === 'right' ? 100 : 0,
              y: position === 'bottom' ? 100 : 0,
            }}
            transition={{
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn(
              'fixed z-50 glass-panel m-4',
              positionStyles[position],
              sizeStyles[size][position],
              className
            )}
          >
            {/* Header */}
            {(title || onClose) && (
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                {title && (
                  <h2 className="text-lg font-medium text-white tracking-tight">
                    {title}
                  </h2>
                )}
                {onClose && (
                  <button
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                    aria-label="Close panel"
                  >
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                )}
              </div>
            )}

            {/* Content */}
            <div className="p-6 overflow-y-auto h-[calc(100%-80px)]">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
