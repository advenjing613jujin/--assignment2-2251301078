import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Newspaper,
  Clock,
  MapPin,
  TrendingUp,
  AlertCircle,
  Building,
  FileText,
  Gavel
} from 'lucide-react';

interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  category: string;
  region: string;
  timeAgo: string;
  importance: 'high' | 'medium' | 'low';
  readingTime: number;
}

const newsCategories = [
  { id: 'all', label: 'All News', icon: Newspaper },
  { id: 'diplomacy', label: 'Diplomacy', icon: Building },
  { id: 'election', label: 'Elections', icon: Gavel },
  { id: 'policy', label: 'Policy', icon: FileText },
  { id: 'economy', label: 'Economy', icon: TrendingUp },
  { id: 'security', label: 'Security', icon: AlertCircle },
];

const categoryConfig = {
  diplomacy: { color: 'from-purple-400 to-pink-400', bg: 'rgba(168, 85, 247, 0.1)', icon: Building },
  election: { color: 'from-cyan-400 to-blue-400', bg: 'rgba(34, 211, 238, 0.1)', icon: Gavel },
  policy: { color: 'from-green-400 to-emerald-400', bg: 'rgba(52, 211, 153, 0.1)', icon: FileText },
  economy: { color: 'from-amber-400 to-orange-400', bg: 'rgba(251, 191, 36, 0.1)', icon: TrendingUp },
  security: { color: 'from-rose-400 to-red-400', bg: 'rgba(244, 63, 94, 0.1)', icon: AlertCircle },
};

const importanceIndicators = {
  high: { color: '#fbbf9a', label: 'High Priority' },
  medium: { color: '#fbbf24', label: 'Medium' },
  low: { color: '#94a3b8', label: 'Standard' },
};

const realNews: NewsItem[] = [
  {
    id: '1',
    headline: 'ASEAN Chairmanship Transitions to Malaysia Under Maritime Security Agenda',
    summary: 'Malaysia takes over ASEAN chairmanship with focus on maritime security cooperation and digital economy integration across Southeast Asia.',
    category: 'diplomacy',
    region: 'Southeast Asia',
    timeAgo: '2 hours ago',
    importance: 'high',
    readingTime: 5,
  },
  {
    id: '2',
    headline: 'Japan Dissolves Lower House Ahead of Snap General Election',
    summary: 'Japanese Prime Minister announces dissolution of the House of Representatives, setting the stage for national elections in July.',
    category: 'election',
    region: 'East Asia',
    timeAgo: '5 hours ago',
    importance: 'high',
    readingTime: 3,
  },
  {
    id: '3',
    headline: 'CPTPP Expansion Talks Advance With Five Applicant Economies',
    summary: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership negotiations progress with new member applications from India, South Korea, and others.',
    category: 'policy',
    region: 'Multiple',
    timeAgo: '8 hours ago',
    importance: 'medium',
    readingTime: 7,
  },
  {
    id: '4',
    headline: 'China Announces New Economic Stimulus Package Amid Slowdown',
    summary: 'Beijing unveils ¥1 trillion infrastructure investment plan to boost economic growth and address industrial overcapacity.',
    category: 'economy',
    region: 'East Asia',
    timeAgo: '12 hours ago',
    importance: 'high',
    readingTime: 4,
  },
  {
    id: '5',
    headline: 'Quad Nations Conclude Joint Naval Exercise in South China Sea',
    summary: 'Australia, India, Japan, and US conduct multi-domain military drills as part of regional security cooperation framework.',
    category: 'security',
    region: 'Southeast Asia',
    timeAgo: '1 day ago',
    importance: 'medium',
    readingTime: 6,
  },
  {
    id: '6',
    headline: 'Pacific Island Nations Form Climate Alliance for Resilience Fund',
    summary: '12 Pacific countries establish unified front to secure climate financing and adaptation funding mechanisms.',
    category: 'policy',
    region: 'Oceania',
    timeAgo: '1 day ago',
    importance: 'high',
    readingTime: 5,
  },
];

export function NewsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredNews = activeCategory === 'all'
    ? realNews
    : realNews.filter(n => n.category === activeCategory);

  return (
    <section className="section-padding relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent pointer-events-none" />

      <div className="container-cinematic relative">
        {/* Header - Editorial Style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card-subtle border border-white/10 mb-6">
            <Newspaper className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium tracking-wider text-white/70">Regional Intelligence</span>
          </div>

          <h2 className="text-display-xl md:text-display-2xl lg:text-display-3xl font-bold mb-4">
            <span className="text-white">Regional</span>
            <span className="text-white/60 ml-3">News</span>
            <motion.div
              className="absolute inset-x-0 -bottom-2 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            />
          </h2>

          <p className="text-xl text-white/50 max-w-3xl leading-relaxed">
            Real-time analysis of political developments, economic indicators, and security across the Asia-Pacific
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-2">
            {newsCategories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;

              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-white scale-105'
                      : 'text-white/50 hover:text-white/70'
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${category.id in categoryConfig ? categoryConfig[category.id as keyof typeof categoryConfig].color : 'from-white/10 to-white/5'} opacity-0 ${
                    isActive ? 'opacity-100' : ''
                  } transition-opacity duration-300`} />
                  <div className={`absolute inset-0 rounded-xl border border-white/20 opacity-0 ${
                    isActive ? 'opacity-100' : ''
                  } transition-opacity duration-300`} />
                  <Icon className="w-4 h-4 mr-2 inline-block" />
                  {category.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* News Grid - Enhanced Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredNews.map((item: NewsItem, index: number) => {
              const config = categoryConfig[item.category as keyof typeof categoryConfig] || { color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.1)' };
              const importance = importanceIndicators[item.importance as keyof typeof importanceIndicators];

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group"
                >
                  {/* Enhanced Card with Glassmorphism */}
                  <div className="relative overflow-hidden rounded-2xl p-0 border border-white/10 hover:border-white/30 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10">
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />

                    {/* Card content */}
                    <div className="relative p-8">
                      {/* Category Badge */}
                      <div className="inline-flex items-center gap-2 mb-4">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${config.color}`} />
                        <span className="text-xs font-medium text-white/60 uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>

                      {/* Headline */}
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-4 leading-relaxed group-hover:text-white/95 transition-colors text-break">
                        {item.headline}
                      </h3>

                      {/* Summary */}
                      <p className="text-white/60 leading-relaxed mb-8 text-lg text-break">
                        {item.summary}
                      </p>

                      {/* Meta Information */}
                      <div className="flex flex-wrap items-center gap-6 text-sm">
                        <div className="flex items-center gap-1.5 text-white/50">
                          <Clock className="w-4 h-4" />
                          <span>{item.timeAgo}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-white/50">
                          <MapPin className="w-4 h-4" />
                          <span>{item.region}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-white/50">
                          <FileText className="w-4 h-4" />
                          <span>{item.readingTime} min read</span>
                        </div>
                      </div>

                      {/* Importance Indicator */}
                      {item.importance === 'high' && (
                        <div className="mt-4 flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: importance.color }}
                          />
                          <span className="text-xs text-white/60">{importance.label}</span>
                        </div>
                      )}

                      {/* Hover Effect */}
                      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <motion.div
                        className="absolute inset-0 rounded-2xl border border-white/20 opacity-0 -translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                        style={{ boxShadow: '0 20px 40px rgba(255, 255, 255, 0.1)' }}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="px-10 py-4 glass-card-subtle border border-white/10 text-white font-medium rounded-xl hover:border-white/30 hover:bg-white/5 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Load More Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}