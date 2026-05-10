import { motion } from 'framer-motion';
import { Globe2, Menu, X, Search, Bell } from 'lucide-react';
import { useState } from 'react';
import { GlassIconButton } from './ui/GlassButton';
import { GlassTabs } from './ui/GlassNavigation';
import { cn } from '../utils/cn';

interface HeaderProps {
  activeLayer: string;
  onLayerChange: (layer: string) => void;
}

const layers = [
  { id: 'overview', label: 'Overview' },
  { id: 'elections', label: 'Elections', badge: 8 },
  { id: 'diplomacy', label: 'Diplomacy' },
  { id: 'timeline', label: 'Timeline' },
];

export function Header({ activeLayer, onLayerChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 py-4"
      >
        <div className="max-w-[1800px] mx-auto">
          <div className="glass-panel px-4 py-3 flex items-center justify-between gap-4">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center border border-cyan-500/20">
                <Globe2 className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-semibold text-white tracking-tight leading-tight">
                  Asia-Pacific
                </h1>
                <p className="text-[11px] text-slate-400 tracking-wide uppercase">
                  Political Observatory
                </p>
              </div>
            </motion.div>

            {/* Navigation Tabs - Desktop */}
            <div className="hidden lg:block">
              <GlassTabs
                tabs={layers}
                activeTab={activeLayer}
                onTabChange={onLayerChange}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <GlassIconButton
                icon={<Search className="w-full h-full" />}
                label="Search"
                size="sm"
                variant="subtle"
                onClick={() => setSearchOpen(!searchOpen)}
              />
              <GlassIconButton
                icon={<Bell className="w-full h-full" />}
                label="Notifications"
                size="sm"
                variant="subtle"
              />
              <div className="w-px h-6 bg-white/10 mx-1" />
              <GlassIconButton
                icon={isMenuOpen ? <X className="w-full h-full" /> : <Menu className="w-full h-full" />}
                label="Menu"
                size="sm"
                variant="subtle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden"
              />
            </div>
          </div>

          {/* Layer Pills - Mobile */}
          <div className="lg:hidden mt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {layers.map((layer) => (
              <button
                key={layer.id}
                onClick={() => onLayerChange(layer.id)}
                className={cn(
                  'flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
                  activeLayer === layer.id
                    ? 'bg-white/10 text-white'
                    : 'glass-subtle text-slate-400 hover:text-slate-200'
                )}
              >
                <span className="flex items-center gap-2">
                  {layer.label}
                  {layer.badge !== undefined && layer.badge > 0 && (
                    <span className="bg-cyan-500/30 text-cyan-200 text-xs px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {layer.badge}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, pointerEvents: 'none' }}
      animate={{
        opacity: isOpen ? 1 : 0,
        y: isOpen ? 0 : -20,
        pointerEvents: isOpen ? 'auto' : 'none',
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-24 left-4 right-4 z-30 lg:hidden"
    >
      <div className="glass-panel p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Regions
          </h3>
          {['East Asia', 'Southeast Asia', 'South Asia', 'Oceania', 'Pacific'].map((region) => (
            <button
              key={region}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 transition-colors"
              onClick={onClose}
            >
              {region}
            </button>
          ))}
        </div>
        <div className="h-px bg-white/10" />
        <div className="space-y-2">
          <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Data Views
          </h3>
          {['Election Tracker', 'Diplomatic Network', 'Conflict Monitor', 'Trade Flows'].map(
            (view) => (
              <button
                key={view}
                className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 transition-colors"
                onClick={onClose}
              >
                {view}
              </button>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
}
