import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, TrendingUp, Globe } from 'lucide-react';

const HeroSection = () => {
  const [animatedCount, setAnimatedCount] = useState([0, 0, 0]);

  useEffect(() => {
    // Animate counters
    const timers = [
      setTimeout(() => {
        const interval = setInterval(() => {
          setAnimatedCount(prev => {
            if (prev[0] < 48) {
              return [prev[0] + 1, prev[1], prev[2]];
            }
            clearInterval(interval);
            return prev;
          });
        }, 50);
      }, 500),

      setTimeout(() => {
        const interval = setInterval(() => {
          setAnimatedCount(prev => {
            if (prev[1] < 12) {
              return [prev[0], prev[1] + 1, prev[2]];
            }
            clearInterval(interval);
            return prev;
          });
        }, 100);
      }, 1000),

      setTimeout(() => {
        const interval = setInterval(() => {
          setAnimatedCount(prev => {
            if (prev[2] < 2.8) {
              return [prev[0], prev[1], parseFloat((prev[2] + 0.1).toFixed(1))];
            }
            clearInterval(interval);
            return [prev[0], prev[1], 2.8];
          });
        }, 100);
      }, 1500)
    ];

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
          {Array.from({ length: 144 }).map((_, i) => (
            <div
              key={i}
              className="border border-white/5 relative group"
              style={{
                animation: `pulse-grid ${20 + Math.random() * 20}s infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 100],
              y: [0, (Math.random() - 0.5) * 100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              delay: Math.random() * 10,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container-cinematic px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-7xl mx-auto"
        >
          {/* Subtitle with Pulse Effect */}
          <motion.div
            className="mb-6 flex items-center justify-center gap-2 opacity-80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.8 }}
          >
            <div className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-20" />
            <span className="text-sm font-medium tracking-wider uppercase text-cyan-400/60">
              Regional Intelligence Platform
            </span>
            <div className="h-px bg-gradient-to-r from-cyan-400 via-transparent to-transparent w-20" />
          </motion.div>

          {/* Main Title */}
          <motion.h1 className="text-display-xl md:text-display-2xl lg:text-display-3xl font-bold mb-8 leading-tight">
            <span className="text-white block">Asia-Pacific</span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mt-2 block">
              Observatory
            </span>
            <motion.div
              className="absolute inset-x-0 -bottom-4 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, delay: 1 }}
            />
          </motion.h1>

          {/* Description */}
          <motion.p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-12 leading-relaxed">
            Real-time analysis of regional affairs, elections, and international cooperation across the Asia-Pacific
          </motion.p>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              className="relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm" />
              <div className="relative glass-card-subtle rounded-2xl p-8 border border-white/5 card-content">
                <MapPin className="w-8 h-8 text-cyan-400 mb-4" />
                <div className="text-5xl md:text-6xl font-bold text-white mb-2 stat-number">
                  {animatedCount[0]}+
                </div>
                <div className="text-lg text-white/60 text-break">Countries</div>
                <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-400"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, delay: 2 }}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm" />
              <div className="relative glass-card-subtle rounded-2xl p-8 border border-white/5 card-content">
                <TrendingUp className="w-8 h-8 text-purple-400 mb-4" />
                <div className="text-5xl md:text-6xl font-bold text-white mb-2 stat-number">
                  {animatedCount[1]}K
                </div>
                <div className="text-lg text-white/60 text-break">Daily Updates</div>
                <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-400 to-pink-400"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, delay: 2.2 }}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm" />
              <div className="relative glass-card-subtle rounded-2xl p-8 border border-white/5 card-content">
                <Globe className="w-8 h-8 text-green-400 mb-4" />
                <div className="text-5xl md:text-6xl font-bold text-white mb-2 stat-number">
                  {animatedCount[2]}B
                </div>
                <div className="text-lg text-white/60 text-break">Population</div>
                <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-400"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, delay: 2.4 }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
          >
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Data
            </motion.button>
            <motion.button
              className="px-8 py-4 glass-card-subtle border border-white/10 text-white font-semibold rounded-full hover:border-white/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Wave Animation */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <svg
          className="absolute bottom-0 left-0 right-0 h-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <motion.path
            fill="url(#wave-gradient)"
            d="M0,40 C240,90 480,20 720,40 C960,60 1200,10 1440,40 L1440,100 L0,100 Z"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 2 }}
          />
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.1)" />
              <stop offset="50%" stopColor="rgba(59,130,246,0.1)" />
              <stop offset="100%" stopColor="rgba(168,85,247,0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <style>{`
        @keyframes pulse-grid {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.08; }
        }

        .text-display-xl {
          font-size: clamp(2.5rem, 8vw, 4rem);
          line-height: 1.1;
        }

        .text-display-2xl {
          font-size: clamp(3rem, 10vw, 5rem);
          line-height: 1.05;
        }

        .text-display-3xl {
          font-size: clamp(3.5rem, 12vw, 6rem);
          line-height: 1;
        }
      `}</style>
    </section>
  );
};

export { HeroSection };