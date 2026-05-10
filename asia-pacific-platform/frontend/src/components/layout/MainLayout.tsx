import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import SideNav from './SideNav';
import { cn } from '@/utils';

interface MainLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, className }) => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-navy-lighter to-navy">
      <Header onMenuClick={() => setIsSideNavOpen(true)} />

      <SideNav
        isOpen={isSideNavOpen}
        onClose={() => setIsSideNavOpen(false)}
      />

      <main className={cn('container mx-auto px-4 py-8', className)}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default MainLayout;