import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { timelineService } from '../services/dataService';
import type { TimelineEvent } from '../types';

const typeIcons = {
  election: '🗳️',
  summit: '🤝',
  policy: '📋',
  crisis: '⚠️',
  milestone: '🎯',
  agreement: '✍️',
};

const typeColors = {
  election: 'from-cyan-400 to-blue-400',
  summit: 'from-purple-400 to-pink-400',
  policy: 'from-green-400 to-emerald-400',
  crisis: 'from-rose-400 to-red-400',
  milestone: 'from-amber-400 to-orange-400',
  agreement: 'from-indigo-400 to-blue-400',
};

const impactColors = {
  high: 'bg-red-400/20',
  medium: 'bg-amber-400/20',
  low: 'bg-emerald-400/20',
};

function getCardHeight(event: TimelineEvent): string {
  if (event.importance === 'major' || event.type === 'election' || event.type === 'summit') {
    return 'h-80';
  } else if (event.importance === 'significant') {
    return 'h-64';
  } else {
    return 'h-48';
  }
}

export function TimelinePage() {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [selectedYear, setSelectedYear] = useState(2024);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsData, yearsData] = await Promise.all([
          timelineService.getTimelineEvents(selectedYear),
          timelineService.getTimelineYears(),
        ]);
        setEvents(eventsData);
        setYears(yearsData);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch timeline data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedYear]);

  // Sort events by date
  const sortedEvents = [...events].sort((a, b) => {
    const monthOrder = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
  });

  const majorEvents = sortedEvents.filter(e => e.importance === 'major');
  const significantEvents = sortedEvents.filter(e => e.importance === 'significant');
  const minorEvents = sortedEvents.filter(e => e.importance === 'minor');

  const handleYearChange = (direction: 'prev' | 'next') => {
    const currentIndex = years.indexOf(selectedYear);
    let newIndex;

    if (direction === 'prev') {
      newIndex = currentIndex - 1 >= 0 ? currentIndex - 1 : years.length - 1;
    } else {
      newIndex = currentIndex + 1 < years.length ? currentIndex + 1 : 0;
    }

    setSelectedYear(years[newIndex]);
  };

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
            Regional Events Timeline
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Key political, economic, and diplomatic events shaping the Asia-Pacific region
          </p>
        </motion.div>

        {/* Year Navigator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex items-center justify-center"
        >
          <div className="glass-card rounded-2xl px-8 py-4 border border-white/60">
            <div className="flex items-center gap-6">
              <motion.button
                onClick={() => handleYearChange('prev')}
                className="p-2 rounded-lg hover:bg-white/50 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-5 h-5 text-slate-600" />
              </motion.button>

              <div className="text-center">
                <div className="text-sm text-slate-500 mb-1">Timeline Year</div>
                <div className="text-3xl font-bold text-slate-800">{selectedYear}</div>
              </div>

              <motion.button
                onClick={() => handleYearChange('next')}
                className="p-2 rounded-lg hover:bg-white/50 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        {loading ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8 animate-pulse"
              >
                <div className="h-8 bg-slate-200 rounded mb-4" />
                <div className="h-4 bg-slate-200 rounded mb-4" />
                <div className="h-6 bg-slate-200 rounded" />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {/* Major Events */}
            {majorEvents.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-700 mb-6">Major Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {majorEvents.map((event, index) => (
                    <EventCard key={event.id} event={event} index={index} typeColors={typeColors} />
                  ))}
                </div>
              </section>
            )}

            {/* Significant Events */}
            {significantEvents.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-700 mb-6">Significant Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {significantEvents.map((event, index) => (
                    <EventCard key={event.id} event={event} index={index + majorEvents.length} typeColors={typeColors} />
                  ))}
                </div>
              </section>
            )}

            {/* Minor Events */}
            {minorEvents.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-700 mb-6">Minor Events</h2>
                <div className="grid grid-cols-1 gap-8">
                  {minorEvents.map((event, index) => (
                    <EventCard key={event.id} event={event} index={index + majorEvents.length + significantEvents.length} typeColors={typeColors} />
                  ))}
                </div>
              </section>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Individual Event Card Component
interface EventCardProps {
  event: TimelineEvent;
  index: number;
  typeColors: Record<string, string>;
}

function EventCard({ event, index, typeColors }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative"
    >
      {/* Timeline Line */}
      <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-slate-300/30 to-slate-200/30" />

      {/* Timeline Node */}
      <div className={`absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-r ${typeColors[event.type]} flex items-center justify-center z-10`}>
        <span className="text-white text-lg">{typeIcons[event.type]}</span>
      </div>

      {/* Event Card */}
      <div
        className={`relative ${getCardHeight(event)} rounded-2xl overflow-hidden border border-white/60 transition-all duration-300 hover:shadow-xl hover:shadow-white/10`}
      >
        {/* Background Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${typeColors[event.type]} opacity-10`}
        />

        {/* Card Content */}
        <div className="relative h-full p-8 flex flex-col">
          {/* Date Header */}
          <div className="mb-4">
            <div className="text-4xl font-bold text-slate-800 tracking-tight">
              {event.date}
            </div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">
              {event.month}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Type Badge */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-lg">{typeIcons[event.type]}</span>
              <span className="text-xs font-medium text-slate-600 uppercase tracking-wider">
                {event.type}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 leading-tight text-break">
              {event.title}
            </h3>

            {/* Country */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm text-slate-500">📍</span>
              <span className="text-slate-600">{event.country}</span>
            </div>

            {/* Description */}
            <p className="text-slate-600 leading-relaxed mb-4 text-break">
              {event.description}
            </p>

            {/* Impact Indicator */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Impact:</span>
                <div className={`w-2 h-2 rounded-full ${impactColors[event.impact]}`} />
                <span className="text-xs text-slate-500 capitalize">{event.impact}</span>
              </div>
              <span className="text-xs text-slate-400 font-medium">Event #{index + 1}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}