import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Users,
  FileText,
  AlertCircle,
  Building,
  MapPin,
  Crown,
  Zap
} from 'lucide-react';

interface TimelineEvent {
  id: string;
  date: string;
  month: string;
  title: string;
  type: 'election' | 'summit' | 'policy' | 'crisis' | 'milestone' | 'agreement';
  country: string;
  description: string;
  importance: 'major' | 'significant' | 'minor';
  impact: 'high' | 'medium' | 'low';
}

const typeIcons = {
  election: Crown,
  summit: Users,
  policy: FileText,
  crisis: AlertCircle,
  milestone: Zap,
  agreement: Building,
};

const typeConfig = {
  election: {
    color: 'from-cyan-400 to-blue-400',
    bg: 'rgba(34, 211, 238, 0.1)',
    gradient: 'linear-gradient(135deg, rgba(34, 211, 238, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)'
  },
  summit: {
    color: 'from-purple-400 to-pink-400',
    bg: 'rgba(168, 85, 247, 0.1)',
    gradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)'
  },
  policy: {
    color: 'from-green-400 to-emerald-400',
    bg: 'rgba(52, 211, 153, 0.1)',
    gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)'
  },
  crisis: {
    color: 'from-rose-400 to-red-400',
    bg: 'rgba(244, 63, 94, 0.1)',
    gradient: 'linear-gradient(135deg, rgba(244, 63, 94, 0.2) 0%, rgba(239, 68, 68, 0.2) 100%)'
  },
  milestone: {
    color: 'from-amber-400 to-orange-400',
    bg: 'rgba(251, 191, 36, 0.1)',
    gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(249, 115, 22, 0.2) 100%)'
  },
  agreement: {
    color: 'from-indigo-400 to-blue-400',
    bg: 'rgba(99, 102, 241, 0.1)',
    gradient: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)'
  },
};

const impactColors = {
  high: 'bg-red-400/20',
  medium: 'bg-amber-400/20',
  low: 'bg-emerald-400/20',
};

const realEvents: TimelineEvent[] = [
  {
    id: '1',
    date: '15',
    month: 'JAN',
    title: 'Diet Regular Session Opens',
    type: 'policy',
    country: 'Japan',
    description: 'Japanese Diet begins regular session with focus on economic stimulus and defense budget',
    importance: 'significant',
    impact: 'high',
  },
  {
    id: '2',
    date: '28',
    month: 'FEB',
    title: 'ASEAN Foreign Ministers\' Retreat',
    type: 'summit',
    country: 'Malaysia',
    description: 'ASEAN foreign ministers convene for strategic discussions on regional security',
    importance: 'major',
    impact: 'high',
  },
  {
    id: '3',
    date: '12',
    month: 'MAR',
    title: 'House of Representatives Election',
    type: 'election',
    country: 'Japan',
    description: 'Japanese national elections with focus on economic recovery and security policies',
    importance: 'major',
    impact: 'high',
  },
  {
    id: '4',
    date: '25',
    month: 'APR',
    title: 'CPTPP Ministerial Meeting',
    type: 'summit',
    country: 'Singapore',
    description: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership discussions',
    importance: 'significant',
    impact: 'medium',
  },
  {
    id: '5',
    date: '10',
    month: 'MAY',
    title: 'Pacific Islands Forum Summit',
    type: 'summit',
    country: 'Fiji',
    description: 'Annual gathering of Pacific Island nations addressing climate change and security',
    importance: 'major',
    impact: 'high',
  },
  {
    id: '6',
    date: '20',
    month: 'JUN',
    title: 'G20 Leaders\' Summit',
    type: 'summit',
    country: 'India',
    description: 'Global leaders discuss economic cooperation and sustainable development goals',
    importance: 'major',
    impact: 'high',
  },
  {
    id: '7',
    date: '05',
    month: 'JUL',
    title: 'ASEAN-US Special Summit',
    type: 'summit',
    country: 'Washington D.C.',
    description: 'ASEAN leaders meet with US President to strengthen strategic partnership',
    importance: 'significant',
    impact: 'medium',
  },
  {
    id: '8',
    date: '15',
    month: 'AUG',
    title: 'Chinese Military Exercises',
    type: 'crisis',
    country: 'Taiwan Strait',
    description: 'Large-scale military exercises in response to political developments',
    importance: 'significant',
    impact: 'high',
  },
  {
    id: '9',
    date: '30',
    month: 'SEP',
    title: 'ASEAN-China Summit',
    type: 'summit',
    country: 'Laos',
    description: 'Annual dialogue between ASEAN and Chinese leadership',
    importance: 'major',
    impact: 'high',
  },
  {
    id: '10',
    date: '12',
    month: 'OCT',
    title: 'RCEP Implementation Review',
    type: 'policy',
    country: 'Multiple',
    description: 'Review of Regional Comprehensive Economic Partnership implementation progress',
    importance: 'minor',
    impact: 'medium',
  },
  {
    id: '11',
    date: '25',
    month: 'NOV',
    title: 'APEC Economic Leaders\' Meeting',
    type: 'summit',
    country: 'Peru',
    description: 'Asia-Pacific Economic Cooperation forum addresses regional economic integration',
    importance: 'major',
    impact: 'high',
  },
  {
    id: '12',
    date: '10',
    month: 'DEC',
    title: 'ASEAN+3 Summit',
    type: 'summit',
    country: 'Japan',
    description: 'ASEAN Plus Three countries discuss financial cooperation and regional stability',
    importance: 'significant',
    impact: 'medium',
  },
];

export function TimelineSection() {
  const [activeEvent, setActiveEvent] = useState<string | null>(null);
  const [selectedYear] = useState(2025);

  // Group events by importance for variable height
  const majorEvents = realEvents.filter(e => e.importance === 'major');
  const significantEvents = realEvents.filter(e => e.importance === 'significant');
  const minorEvents = realEvents.filter(e => e.importance === 'minor');

  const getCardHeight = (event: TimelineEvent) => {
    if (event.importance === 'major') return 'h-64';
    if (event.importance === 'significant') return 'h-56';
    return 'h-48';
  };

  return (
    <section className="section-padding relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent pointer-events-none" />

      <div className="container-cinematic relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card-subtle border border-white/10 mb-6">
            <Calendar className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium tracking-wider text-white/70">Chronological Timeline</span>
          </div>

          <h2 className="text-display-xl md:text-display-2xl lg:text-display-3xl font-bold mb-4">
            <span className="text-white">Regional</span>
            <span className="text-white/60 ml-3">Events</span>
            <motion.div
              className="absolute inset-x-0 -bottom-2 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            />
          </h2>

          <p className="text-xl text-white/50 max-w-3xl leading-relaxed">
            Key political, economic, and diplomatic events shaping the Asia-Pacific region
          </p>
        </motion.div>

        {/* Year Navigator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 flex items-center justify-center"
        >
          <div className="glass-card-subtle rounded-2xl px-8 py-4 border border-white/10">
            <div className="flex items-center gap-4">
              <motion.button
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-5 h-5 text-white/60" />
              </motion.button>

              <div className="text-center">
                <div className="text-sm text-white/50 mb-1">Timeline Year</div>
                <div className="text-3xl font-bold text-white">{selectedYear}</div>
              </div>

              <motion.button
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-5 h-5 text-white/60" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Timeline Grid - Variable Height Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-cyan-400/30 via-purple-400/30 to-pink-400/30" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Major Events - Taller Cards */}
            {majorEvents.map((event: TimelineEvent, index: number) => {
              const Icon = typeIcons[event.type];
              const config = typeConfig[event.type as keyof typeof typeConfig];
              const isActive = activeEvent === event.id;
              const cardHeight = getCardHeight(event);

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="relative"
                  style={{ zIndex: 10 }}
                >
                  {/* Timeline Node */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center z-20`}>
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>

                  {/* Enhanced Card */}
                  <div
                    className={`relative ${cardHeight} rounded-2xl overflow-hidden border border-white/10 transition-all duration-300 ${
                      isActive ? 'scale-[1.02] shadow-[0_20px_60px_rgba(168,85,247,0.3)]' : 'hover:scale-1.01'
                    }`}
                    onMouseEnter={() => setActiveEvent(event.id)}
                    onMouseLeave={() => setActiveEvent(null)}
                  >
                    {/* Background Gradient */}
                    <div
                      className={`absolute inset-0 ${config.gradient} opacity-30`}
                    />

                    {/* Glow Effect on Hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-transparent opacity-0"
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    />

                    {/* Card Content */}
                    <div className="relative h-full p-8 flex flex-col">
                      {/* Date Header */}
                      <div className="mb-4">
                        <div className="text-3xl font-bold text-white tracking-tight">
                          {event.date}
                        </div>
                        <div className="text-sm text-white/50 uppercase tracking-wider">
                          {event.month}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        {/* Type Badge */}
                        <div className="inline-flex items-center gap-2 mb-3">
                          <Icon className="w-4 h-4 text-white/70" />
                          <span className="text-xs font-medium text-white/60 uppercase tracking-wider">
                            {event.type}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 leading-tight text-break">
                          {event.title}
                        </h3>

                        {/* Country */}
                        <div className="flex items-center gap-2 mb-4">
                          <MapPin className="w-4 h-4 text-white/50" />
                          <span className="text-white/60">{event.country}</span>
                        </div>

                        {/* Description */}
                        <p className="text-white/60 leading-relaxed mb-4 text-break">
                          {event.description}
                        </p>

                        {/* Impact Indicator */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-white/50">Impact:</span>
                          <div className={`w-2 h-2 rounded-full ${impactColors[event.impact]}`} />
                          <span className="text-xs text-white/50 capitalize">{event.impact}</span>
                        </div>
                      </div>
                    </div>

                    {/* Active State Border */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl border border-white/30 opacity-0"
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              );
            })}

            {/* Significant Events - Medium Cards */}
            {significantEvents.map((event: TimelineEvent, index: number) => {
              const Icon = typeIcons[event.type];
              const config = typeConfig[event.type as keyof typeof typeConfig];
              const isActive = activeEvent === event.id;
              const cardHeight = getCardHeight(event);

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (majorEvents.length + index) * 0.1, duration: 0.6 }}
                  className="relative"
                  style={{ zIndex: 9 }}
                >
                  {/* Timeline Node */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center z-20`}>
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>

                  {/* Enhanced Card */}
                  <div
                    className={`relative ${cardHeight} rounded-2xl overflow-hidden border border-white/10 transition-all duration-300 ${
                      isActive ? 'scale-[1.02] shadow-[0_20px_60px_rgba(168,85,247,0.3)]' : 'hover:scale-1.01'
                    }`}
                    onMouseEnter={() => setActiveEvent(event.id)}
                    onMouseLeave={() => setActiveEvent(null)}
                  >
                    {/* Similar structure as major events but with slightly different styling */}
                    <div
                      className={`absolute inset-0 ${config.gradient} opacity-20`}
                    />

                    <div className="relative h-full p-6 flex flex-col">
                      <div className="mb-3">
                        <div className="text-2xl font-bold text-white tracking-tight">
                          {event.date}
                        </div>
                        <div className="text-xs text-white/50 uppercase tracking-wider">
                          {event.month}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="inline-flex items-center gap-2 mb-2">
                          <Icon className="w-3.5 h-3.5 text-white/70" />
                          <span className="text-xs font-medium text-white/60 uppercase tracking-wider">
                            {event.type}
                          </span>
                        </div>

                        <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-tight">
                          {event.title}
                        </h3>

                        <div className="flex items-center gap-2 mb-3">
                          <MapPin className="w-3.5 h-3.5 text-white/50" />
                          <span className="text-white/60 text-sm">{event.country}</span>
                        </div>

                        <p className="text-white/60 text-sm leading-relaxed mb-3">
                          {event.description}
                        </p>

                        <div className="flex items-center gap-2">
                          <span className="text-xs text-white/50">Impact:</span>
                          <div className={`w-1.5 h-1.5 rounded-full ${impactColors[event.impact]}`} />
                          <span className="text-xs text-white/50 capitalize">{event.impact}</span>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      className="absolute inset-0 rounded-2xl border border-white/30 opacity-0"
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              );
            })}

            {/* Minor Events - Shorter Cards */}
            {minorEvents.map((event: TimelineEvent, index: number) => {
              const Icon = typeIcons[event.type];
              const config = typeConfig[event.type as keyof typeof typeConfig];
              const isActive = activeEvent === event.id;
              const cardHeight = getCardHeight(event);

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (majorEvents.length + significantEvents.length + index) * 0.1, duration: 0.6 }}
                  className="relative"
                  style={{ zIndex: 8 }}
                >
                  {/* Timeline Node */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center z-20`}>
                    <div className="w-1 h-1 bg-white rounded-full" />
                  </div>

                  {/* Enhanced Card */}
                  <div
                    className={`relative ${cardHeight} rounded-2xl overflow-hidden border border-white/10 transition-all duration-300 ${
                      isActive ? 'scale-[1.02] shadow-[0_20px_60px_rgba(168,85,247,0.3)]' : 'hover:scale-1.01'
                    }`}
                    onMouseEnter={() => setActiveEvent(event.id)}
                    onMouseLeave={() => setActiveEvent(null)}
                  >
                    <div
                      className={`absolute inset-0 ${config.gradient} opacity-10`}
                    />

                    <div className="relative h-full p-4 flex flex-col">
                      <div className="mb-2">
                        <div className="text-xl font-bold text-white tracking-tight">
                          {event.date}
                        </div>
                        <div className="text-xs text-white/50 uppercase tracking-wider">
                          {event.month}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="inline-flex items-center gap-2 mb-2">
                          <Icon className="w-3 h-3 text-white/70" />
                          <span className="text-xs font-medium text-white/60 uppercase tracking-wider">
                            {event.type}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-white mb-1 leading-tight">
                          {event.title}
                        </h3>

                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-white/50" />
                          <span className="text-white/60 text-sm">{event.country}</span>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      className="absolute inset-0 rounded-2xl border border-white/30 opacity-0"
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}