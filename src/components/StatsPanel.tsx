import { motion } from 'framer-motion';
import {
  Users,
  Building,
  TrendingUp,
  Globe,
  Shield,
  DollarSign
} from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  color: string;
  description?: string;
}

function StatCard({ icon, value, label, color, description }: StatCardProps) {
  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Circular Background */}
      <div className="relative">
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${color} opacity-20 blur-xl group-hover:opacity-30 transition-opacity`} />
        <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${color} flex flex-col items-center justify-center mb-6`}>
          <div className="w-6 h-6 text-white/80 mb-1 flex-shrink-0">
            {icon}
          </div>
          <div className="text-2xl font-bold text-white stat-number">
            {value}
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">
          {label}
        </h3>
        {description && (
          <p className="text-sm text-white/60 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {/* Hover Effect */}
      <motion.div
        className="absolute -inset-2 rounded-2xl border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: '0 20px 40px rgba(255, 255, 255, 0.1)' }}
      />
    </motion.div>
  );
}

interface StatsPanelProps {
  className?: string;
}

export function StatsPanel({ className = '' }: StatsPanelProps) {
  const stats = [
    {
      icon: <Users className="w-full h-full" />,
      value: "48",
      label: "Countries",
      color: "from-cyan-400 to-blue-400",
      description: "Asia-Pacific nations covered"
    },
    {
      icon: <Building className="w-full h-full" />,
      value: "125",
      label: "Capitals",
      color: "from-purple-400 to-pink-400",
      description: "Political centers tracked"
    },
    {
      icon: <TrendingUp className="w-full h-full" />,
      value: "12K",
      label: "Daily Updates",
      color: "from-green-400 to-emerald-400",
      description: "Real-time information flow"
    },
    {
      icon: <Globe className="w-full h-full" />,
      value: "2.8B",
      label: "Population",
      color: "from-amber-400 to-orange-400",
      description: "People represented"
    },
    {
      icon: <Shield className="w-full h-full" />,
      value: "85%",
      label: "Security Focus",
      color: "from-rose-400 to-red-400",
      description: "Regional security initiatives"
    },
    {
      icon: <DollarSign className="w-full h-full" />,
      value: "$3.2T",
      label: "Trade Volume",
      color: "from-indigo-400 to-blue-400",
      description: "Annual economic exchange"
    }
  ];

  return (
    <section className={`section-padding relative ${className}`}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent pointer-events-none" />

      <div className="container-cinematic relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 text-center"
        >
          <h2 className="text-display-xl md:text-display-2xl lg:text-display-3xl font-bold mb-4">
            <span className="text-white">Regional</span>
            <span className="text-white/60 ml-3">Statistics</span>
          </h2>
          <p className="text-xl text-white/50 max-w-3xl mx-auto leading-relaxed">
            Key metrics and indicators shaping the Asia-Pacific landscape
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              color={stat.color}
              description={stat.description}
            />
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/60 text-lg leading-relaxed">
            Data updated every 15 minutes from official sources and verified networks
          </p>
        </motion.div>
      </div>
    </section>
  );
}