import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

interface GlassTooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  visible: boolean;
  x: number;
  y: number;
  className?: string;
  offset?: { x: number; y: number };
}

export function GlassTooltip({
  children,
  content,
  visible,
  x,
  y,
  className,
  offset = { x: 16, y: 16 },
}: GlassTooltipProps) {
  return (
    <>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{
              duration: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              position: 'fixed',
              left: x + offset.x,
              top: y + offset.y,
              zIndex: 100,
            }}
            className={cn(
              'pointer-events-none glass-floating rounded-xl px-4 py-3 min-w-[200px] max-w-[320px]',
              className
            )}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface GlassTooltipContentProps {
  title?: string;
  subtitle?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function GlassTooltipContent({
  title,
  subtitle,
  description,
  children,
  className,
}: GlassTooltipContentProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {title && (
        <h4 className="text-sm font-semibold text-white tracking-tight">
          {title}
        </h4>
      )}
      {subtitle && (
        <p className="text-xs text-cyan-muted font-medium">
          {subtitle}
        </p>
      )}
      {description && (
        <p className="text-xs text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
