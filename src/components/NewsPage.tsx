import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, MapPin, TrendingUp } from 'lucide-react';
import { newsService } from '../services/dataService';
import type { NewsItem } from '../types';

const categoryIcons = {
  diplomacy: '🤝',
  election: '🗳️',
  policy: '📋',
  economy: '💰',
  security: '🛡️',
  all: '📰',
};

const categoryColors = {
  diplomacy: 'from-purple-400 to-pink-400',
  election: 'from-cyan-400 to-blue-400',
  policy: 'from-green-400 to-emerald-400',
  economy: 'from-amber-400 to-orange-400',
  security: 'from-rose-400 to-red-400',
  all: 'from-gray-400 to-gray-500',
};

const importanceColors = {
  high: '#fbbf9a',
  medium: '#fbbf24',
  low: '#94a3b8',
};

const importanceLabels = {
  high: 'High Priority',
  medium: 'Medium',
  low: 'Standard',
};

export function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsData, categoriesData] = await Promise.all([
          newsService.getNews(),
          newsService.getNewsCategories(),
        ]);
        setNews(newsData);
        setCategories(categoriesData);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch news:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchFilteredNews = async () => {
      setLoading(true);
      try {
        const filteredNews = await newsService.getNews(activeCategory);
        setNews(filteredNews);
      } catch (error) {
        console.error('Failed to fetch filtered news:', error);
      }
      setLoading(false);
    };

    fetchFilteredNews();
  }, [activeCategory]);

  const filteredNews = activeCategory === 'all'
    ? news
    : news.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen py-12">
      {/* Back Button */}
      <div className="container-cinematic px-6">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-8"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-display-xl md:text-display-2xl lg:text-display-3xl font-bold text-slate-800 mb-4">
            Regional News
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Latest developments and analysis across the Asia-Pacific region
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-slate-800'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${categoryColors[category.id]} opacity-0 ${
                    isActive ? 'opacity-20' : ''
                  } transition-opacity duration-300`} />
                  <div className={`absolute inset-0 rounded-xl border border-white/40 opacity-0 ${
                    isActive ? 'opacity-100' : ''
                  } transition-opacity duration-300`} />
                  <span className="relative z-10">
                    <span className="mr-2">{category.icon}</span>
                    {category.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* News Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8 animate-pulse"
              >
                <div className="h-6 bg-slate-200 rounded mb-4" />
                <div className="h-4 bg-slate-200 rounded mb-2 w-3/4" />
                <div className="h-4 bg-slate-200 rounded mb-4 w-1/2" />
                <div className="h-20 bg-slate-200 rounded" />
              </motion.div>
            ))
          ) : (
            filteredNews.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <motion.div
                  className="relative overflow-hidden rounded-2xl p-8 border border-white/60 hover:border-white/80 transition-all duration-300 hover:shadow-xl hover:shadow-white/10"
                  whileHover={{ y: -4 }}
                >
                  {/* Category Badge */}
                  <motion.div
                    className="inline-flex items-center gap-2 mb-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${categoryColors[item.category]}`} />
                    <span className="text-sm font-medium text-slate-600 uppercase tracking-wider">
                      {item.category}
                    </span>
                  </motion.div>

                  {/* Headline */}
                  <motion.h3
                    className="text-xl md:text-2xl font-bold text-slate-800 mb-4 leading-relaxed group-hover:text-slate-700 transition-colors text-break"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {item.headline}
                  </motion.h3>

                  {/* Summary */}
                  <motion.p
                    className="text-slate-600 leading-relaxed mb-6 text-lg text-break"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    {item.summary}
                  </motion.p>

                  {/* Meta Information */}
                  <motion.div
                    className="flex items-center justify-between text-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-500">{item.region}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-500">{item.timeAgo}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded bg-white/50 text-slate-600 text-xs">
                        {item.readingTime} min read
                      </span>
                      <div
                        className="px-2 py-1 rounded text-xs"
                        style={{ backgroundColor: importanceColors[item.importance] }}
                      >
                        {importanceLabels[item.importance]}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.article>
            ))
          )}
        </motion.div>

        {filteredNews.length === 0 && !loading && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-slate-500 text-lg">No news found in this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}