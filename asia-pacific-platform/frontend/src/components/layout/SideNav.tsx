import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Map, Clock, Globe, MessageSquare, Settings } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

interface SideNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { id: 'map', label: 'Regional Map', icon: Map, href: '#' },
  { id: 'timeline', label: 'Timeline', icon: Clock, href: '#' },
  { id: 'countries', label: 'Countries', icon: Globe, href: '#' },
  { id: 'discussions', label: 'Discussions', icon: MessageSquare, href: '#' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '#' },
];

const SideNav: React.FC<SideNavProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Side Navigation */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30 }}
            className="fixed left-0 top-0 h-full w-64 z-50"
          >
            <GlassCard className="h-full">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-4 border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">
                      Navigation
                    </h2>
                    <button
                      onClick={onClose}
                      className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Navigation Items */}
                <nav className="flex-1 p-4 space-y-2">
                  {navItems.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors group"
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                      }}
                    >
                      <item.icon className="w-5 h-5 text-gray-400 group-hover:text-cyan-400" />
                      <span className="text-white group-hover:text-cyan-400">
                        {item.label}
                      </span>
                    </a>
                  ))}
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-white/10">
                  <div className="text-xs text-gray-400">
                    Asia-Pacific Public Affairs Platform
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SideNav;