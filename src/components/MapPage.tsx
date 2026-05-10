import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { LeafletMap } from './LeafletMap';

export function MapPage() {
  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="absolute top-6 left-6 z-[1001]">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800 px-4 py-2 glass-card rounded-lg border border-white/60"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </motion.button>
      </div>

      {/* Map Container */}
      <div className="w-full h-screen">
        <LeafletMap />
      </div>
    </div>
  );
}