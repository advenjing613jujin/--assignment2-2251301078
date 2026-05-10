import { motion } from 'framer-motion';
import { Home, Map, Newspaper, Calendar, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

const navItems = [
  { id: 'home', label: '🏠 主页', icon: Home },
  { id: 'map', label: '🗺️ 地图', icon: Map },
  { id: 'news', label: '📰 新闻', icon: Newspaper },
  { id: 'timeline', label: '📅 时间轴', icon: Calendar },
];

export function ModernNavigation({ activeSection = 'home', onSectionChange }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <header className="sticky top-0 z-50 px-6 py-4">
        <nav className="max-w-7xl mx-auto">
          <div className="glass-card rounded-2xl px-6 py-4 flex items-center justify-between border border-white/60">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center border border-white/50">
                <span className="text-white text-lg">🌏</span>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-800">Asia-Pacific</h1>
                <p className="text-xs text-slate-500">Observatory</p>
              </div>
            </div>

            {/* Desktop Navigation Items */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => onSectionChange?.(item.id)}
                    className={`flex items-center gap-2 font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-slate-800 border-b-2 border-blue-500 pb-2'
                        : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/50 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-slate-600" />
              ) : (
                <Menu className="w-5 h-5 text-slate-600" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-80 glass-card border-l border-white/60 z-50 md:hidden"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center border border-white/50">
                    <span className="text-white text-lg">🌏</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">Asia-Pacific</h2>
                    <p className="text-sm text-slate-500">Observatory</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          onSectionChange?.(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 font-medium transition-all duration-300 ${
                          isActive
                            ? 'bg-white/20 text-slate-800'
                            : 'text-slate-600 hover:text-slate-700 hover:bg-white/10'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <div className="ml-auto w-2 h-2 rounded-full bg-blue-500" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}