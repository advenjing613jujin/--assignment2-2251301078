import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  activeLayer: string;
  onLayerChange: (layer: string) => void;
}

export function Layout({ children, activeLayer, onLayerChange }: LayoutProps) {
  return (
    <div className="min-h-screen relative">
      {/* Atmospheric Background */}
      <div className="atmospheric-bg" />

      {/* Header */}
      <Header activeLayer={activeLayer} onLayerChange={onLayerChange} />

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pt-28 lg:pt-24 pb-6 min-h-screen"
      >
        <div className="h-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1800px] mx-auto h-full">
            {children}
          </div>
        </div>
      </motion.main>

      {/* Ambient glow effects */}
      <div className="fixed bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="fixed top-1/4 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[96px] pointer-events-none" />
    </div>
  );
}
