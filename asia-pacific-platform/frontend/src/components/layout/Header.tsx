import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import GlassButton from '../ui/GlassButton';
import { Menu, Globe, Search } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto px-4 h-16">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Menu className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center space-x-2">
              <Globe className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-semibold text-white">
                Asia-Pacific
              </span>
            </div>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <GlassCard variant="light" className="w-64">
              <div className="flex items-center px-3 py-2">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search regions, topics..."
                  className="bg-transparent text-white placeholder-gray-400 outline-none text-sm flex-1"
                />
              </div>
            </GlassCard>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center space-x-4"
          >
            <GlassButton variant="ghost" size="sm">
              Map
            </GlassButton>
            <GlassButton variant="ghost" size="sm">
              Timeline
            </GlassButton>
            <GlassButton variant="ghost" size="sm">
              Countries
            </GlassButton>
            <GlassButton variant="ghost" size="sm">
              Discussions
            </GlassButton>
          </motion.nav>
        </div>
      </div>
    </header>
  );
};

export default Header;