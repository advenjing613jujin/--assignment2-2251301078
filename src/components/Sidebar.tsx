import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { GlassCard } from './ui/GlassCard';
import { GlassIconButton } from './ui/GlassButton';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right';
  title?: string;
  children?: React.ReactNode;
}

export function Sidebar({
  isOpen,
  onClose,
  position = 'right',
  title,
  children
}: SidebarProps) {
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
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-md z-40"
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: position === 'right' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: position === 'right' ? '100%' : '-100%' }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 300,
              mass: 0.8
            }}
            className={`
              fixed top-0 ${position}-0 h-full w-full max-w-md z-50
              p-4 md:p-6
            `}
          >
            <GlassCard variant="panel" className="h-full flex flex-col overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  {title && (
                    <>
                      <h2 className="text-[16px] font-semibold text-white/90 tracking-tight">{title}</h2>
                      <ChevronRight className="w-4 h-4 text-white/30" strokeWidth={1.5} />
                    </>
                  )}
                </div>
                <GlassIconButton
                  icon={<X className="w-4 h-4" />}
                  label="Close"
                  onClick={onClose}
                  variant="subtle"
                  size="sm"
                />
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-5">
                {children}
              </div>
            </GlassCard>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function SidebarPlaceholder() {
  return (
    <div className="space-y-4">
      {/* Region Overview */}
      <div className="glass-subtle rounded-xl p-4 group hover:bg-white/[0.03] transition-colors cursor-pointer">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-white/30 tracking-wider font-light">Region</span>
          <span className="text-[10px] text-white/20">Geographic area</span>
        </div>
        <div className="text-[18px] font-normal text-white/60 tracking-tight">East Asia</div>
      </div>

      <div className="glass-subtle rounded-xl p-4 group hover:bg-white/[0.03] transition-colors cursor-pointer">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-white/30 tracking-wider font-light">Capital</span>
          <span className="text-[10px] text-white/20">Government seat</span>
        </div>
        <div className="text-[18px] font-normal text-white/60 tracking-tight">Tokyo</div>
      </div>

      <div className="glass-subtle rounded-xl p-4 group hover:bg-white/[0.03] transition-colors cursor-pointer">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-white/30 tracking-wider font-light">Population</span>
          <span className="text-[10px] text-white/20">Total residents</span>
        </div>
        <div className="text-[18px] font-normal text-white/60 tracking-tight">125.7M</div>
      </div>

      <div className="glass-subtle rounded-xl p-4 group hover:bg-white/[0.03] transition-colors cursor-pointer">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-white/30 tracking-wider font-light">System</span>
          <span className="text-[10px] text-white/20">Political structure</span>
        </div>
        <div className="text-[18px] font-normal text-white/60 tracking-tight">Parliamentary Constitutional Monarchy</div>
      </div>

      {/* Recent Activity */}
      <div className="pt-6 border-t border-white/[0.04]">
        <h4 className="text-[12px] font-semibold text-white/60 tracking-wider mb-4">Recent Activity</h4>

        <div className="space-y-3">
          <div className="glass-subtle rounded-lg p-3 group hover:bg-white/[0.03] transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 mt-2 group-hover:bg-cyan-400 transition-colors" />
              <div>
                <div className="text-[13px] text-white/70 mb-1">Diet budget deliberations</div>
                <div className="text-[11px] text-white/30">3 days ago</div>
              </div>
            </div>
          </div>

          <div className="glass-subtle rounded-lg p-3 group hover:bg-white/[0.03] transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 mt-2 group-hover:bg-cyan-400 transition-colors" />
              <div>
                <div className="text-[13px] text-white/70 mb-1">US-Japan Security Consultative Committee</div>
                <div className="text-[11px] text-white/30">1 week ago</div>
              </div>
            </div>
          </div>

          <div className="glass-subtle rounded-lg p-3 group hover:bg-white/[0.03] transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 mt-2 group-hover:bg-cyan-400 transition-colors" />
              <div>
                <div className="text-[13px] text-white/70 mb-1">G7 follow-up on digital economy</div>
                <div className="text-[11px] text-white/30">2 weeks ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related News */}
      <div className="pt-6 border-t border-white/[0.04]">
        <h4 className="text-[12px] font-semibold text-white/60 tracking-wider mb-4">Related News</h4>

        <div className="space-y-3">
          <div className="group cursor-pointer">
            <div className="text-[13px] text-white/60 group-hover:text-cyan-300/80 transition-colors leading-snug">
              Japan announces $50B investment in semiconductor manufacturing
            </div>
            <div className="text-[11px] text-white/30 mt-1 group-hover:text-white/40 transition-colors">Read more →</div>
          </div>

          <div className="group cursor-pointer">
            <div className="text-[13px] text-white/60 group-hover:text-cyan-300/80 transition-colors leading-snug">
              South Korea and Japan sign new intelligence sharing agreement
            </div>
            <div className="text-[11px] text-white/30 mt-1 group-hover:text-white/40 transition-colors">Read more →</div>
          </div>
        </div>
      </div>
    </div>
  );
}
