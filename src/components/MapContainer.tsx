import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Layers,
  Search,
  Filter,
  X,
  Activity,
  TrendingUp
} from 'lucide-react';
import { GlassCard } from './ui/GlassCard';
import { AsiaPacificMap, OceanParticles } from './map';
import { asiaPacificCountries } from '../data/asiaPacificCountries';

interface DataPoint {
  id: string;
  country: string;
  x: number;
  y: number;
  intensity: number;
  type: 'news' | 'election' | 'policy' | 'diplomacy';
  value: number;
}

const layers = [
  { id: 'default', label: 'Overview', description: 'Regional boundaries & EEZ' },
  { id: 'elections', label: 'Elections', description: 'Upcoming polls & results' },
  { id: 'economy', label: 'Economy', description: 'Trade corridors & GDP' },
  { id: 'diplomacy', label: 'Relations', description: 'Diplomatic & alliance networks' },
];

const typeColors = {
  news: 'from-cyan-400 to-blue-400',
  election: 'from-purple-400 to-pink-400',
  policy: 'from-green-400 to-emerald-400',
  diplomacy: 'from-amber-400 to-orange-400',
};


// Mock data points for different countries
const generateDataPoints = (): DataPoint[] => {
  const points: DataPoint[] = [];

  // Add points for major countries
  const majorCountries = [
    { country: 'China', x: 104.2, y: 35.9, intensity: 0.9 },
    { country: 'Japan', x: 138.3, y: 36.2, intensity: 0.7 },
    { country: 'India', x: 78.9, y: 20.6, intensity: 0.8 },
    { country: 'Australia', x: 133.8, y: -25.3, intensity: 0.6 },
    { country: 'South Korea', x: 127.8, y: 35.9, intensity: 0.7 },
    { country: 'Indonesia', x: 113.9, y: -0.8, intensity: 0.6 },
    { country: 'Malaysia', x: 109.7, y: 4.2, intensity: 0.5 },
    { country: 'Philippines', x: 122.0, y: 12.9, intensity: 0.5 },
    { country: 'Thailand', x: 100.5, y: 13.8, intensity: 0.5 },
    { country: 'Vietnam', x: 108.3, y: 14.1, intensity: 0.5 },
  ];

  majorCountries.forEach((country) => {
    // Add multiple points per country
    for (let i = 0; i < Math.floor(country.intensity * 5); i++) {
      points.push({
        id: `${country.country}-${i}`,
        country: country.country,
        x: country.x + (Math.random() - 0.5) * 10,
        y: country.y + (Math.random() - 0.5) * 10,
        intensity: country.intensity,
        type: ['news', 'election', 'policy', 'diplomacy'][Math.floor(Math.random() * 4)] as DataPoint['type'],
        value: Math.floor(Math.random() * 100) + 1
      });
    }
  });

  return points;
};

export function MapContainer() {
  const [selectedLayer, setSelectedLayer] = useState('default');
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([]);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const mapSvgRef = useRef<SVGSVGElement | null>(null);

  // Initialize data points
  useEffect(() => {
    setDataPoints(generateDataPoints());
  }, []);

  const handleCountrySelect = useCallback((id: string | null) => {
    setSelectedCountryId(id);
  }, []);


  const toggleFilter = (type: string) => {
    setActiveFilters(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const filteredPoints = activeFilters.length > 0
    ? dataPoints.filter(p => activeFilters.includes(p.type))
    : dataPoints;

  const selectedCountry = selectedCountryId
    ? asiaPacificCountries.get(selectedCountryId)
    : null;

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col">
      {/* Layer Stack — Bottom to Top */}
      <div className="absolute inset-0 overflow-hidden map-edge-light">
        {/* Deep ocean gradient base */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010514] via-[#020617] to-[#030820]" />

        {/* Canvas particles */}
        <OceanParticles />

        {/* Dynamic Data Glow Points */}
        <div className="absolute inset-0" style={{ zIndex: 2 }}>
          {filteredPoints.map((point) => (
            <motion.div
              key={point.id}
              className={`absolute w-4 h-4 rounded-full bg-gradient-to-r ${typeColors[point.type]} opacity-60`}
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
                transform: 'translate(-50%, -50%)',
                filter: 'blur(8px)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-white opacity-20"
                animate={{
                  scale: [1, 2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: Math.random() * 1,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* SVG Map */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          <AsiaPacificMap
            activeLayer={selectedLayer}
            onCountrySelect={handleCountrySelect}
            ref={mapSvgRef}
          />
        </div>

        {/* Depth fog overlay */}
        <div className="depth-fog" />

        {/* Vignette */}
        <div className="ocean-vignette" />
      </div>

      {/* Controls */}
      <div className="absolute top-6 right-6 z-30 flex flex-col gap-3">
        {/* Layer Selector */}
        <GlassCard
          className="w-64 p-4"
          variant="subtle"
          depth="floating"
        >
          <div className="flex items-center gap-3 mb-3">
            <Layers className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-medium text-white">Data Layers</span>
          </div>
          <div className="space-y-2">
            {layers.map((layer) => (
              <motion.button
                key={layer.id}
                onClick={() => setSelectedLayer(layer.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                  selectedLayer === layer.id
                    ? 'bg-white/10 text-white scale-105'
                    : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="font-medium text-sm">{layer.label}</div>
                <div className="text-xs text-white/50 mt-1">{layer.description}</div>
              </motion.button>
            ))}
          </div>
        </GlassCard>

        {/* Filter Panel */}
        <GlassCard
          className="w-64 p-4"
          variant="subtle"
          depth="floating"
        >
          <div className="flex items-center gap-3 mb-3">
            <Filter className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-medium text-white">Activity Filters</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(typeColors).map(([type, color]) => (
              <motion.button
                key={type}
                onClick={() => toggleFilter(type)}
                className={`p-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
                  activeFilters.includes(type)
                    ? 'opacity-100 scale-105'
                    : 'opacity-60 hover:opacity-80 hover:scale-105'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${color}`} />
                <span className="text-xs text-white/80 capitalize">{type}</span>
              </motion.button>
            ))}
          </div>
          {activeFilters.length > 0 && (
            <motion.button
              onClick={() => setActiveFilters([])}
              className="w-full mt-3 px-3 py-2 rounded-lg bg-white/10 text-white text-sm hover:bg-white/20 transition-colors"
            >
              Clear Filters
            </motion.button>
          )}
        </GlassCard>

        {/* Zoom Controls */}
        <div className="flex flex-col gap-2">
          <button
            className="glass-card-subtle w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors"
            onClick={() => {
              const svg = mapSvgRef.current;
              if (!svg) return;
              const el = svg as SVGSVGElement & { __zoomIn?: () => void };
              el.__zoomIn?.();
            }}
          >
            <ZoomIn className="w-4 h-4 text-white" />
          </button>
          <button
            className="glass-card-subtle w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors"
            onClick={() => {
              const svg = mapSvgRef.current;
              if (!svg) return;
              const el = svg as SVGSVGElement & { __zoomOut?: () => void };
              el.__zoomOut?.();
            }}
          >
            <ZoomOut className="w-4 h-4 text-white" />
          </button>
          <button
            className="glass-card-subtle w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Maximize2 className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Country Info Panel */}
      <AnimatePresence>
        {selectedCountry && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute bottom-6 left-6 z-30 w-96"
          >
            <GlassCard
              variant="floating"
              className="p-6"
              depth="floating"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {selectedCountry.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <span className="px-2 py-1 rounded bg-white/10 text-xs">
                      {selectedCountry.region}
                    </span>
                    <span>{selectedCountry.code}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCountryId(null)}
                  className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4 text-white/60" />
                </button>
              </div>

              {/* Country Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {dataPoints
                  .filter(p => p.country === selectedCountry.name)
                  .map((point, index) => (
                    <motion.div
                      key={index}
                      className="p-3 rounded-lg bg-white/5"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${typeColors[point.type]}`} />
                        <span className="text-xs text-white/60 capitalize">{point.type}</span>
                      </div>
                      <div className="text-lg font-semibold text-white">
                        {point.value}
                      </div>
                    </motion.div>
                  ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm rounded-lg hover:shadow-[0_4px_20px_rgba(34,211,238,0.3)] transition-all">
                  View Details
                </button>
                <button className="flex-1 px-4 py-2 glass-subtle border border-white/10 text-white text-sm rounded-lg hover:bg-white/5 transition-all">
                  Export Data
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Stats Bar */}
      <motion.div
        className="absolute bottom-6 right-6 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <GlassCard
          variant="subtle"
          className="px-6 py-3 flex items-center gap-6"
          depth="flat"
        >
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/60">Active Points:</span>
            <span className="text-sm font-semibold text-white">
              {filteredPoints.length}
            </span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-white/60">Intensity:</span>
            <span className="text-sm font-semibold text-white">
              {Math.round(filteredPoints.reduce((sum, p) => sum + p.intensity, 0) / filteredPoints.length * 100) || 0}%
            </span>
          </div>
        </GlassCard>
      </motion.div>

      {/* Search Bar */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-30">
        <GlassCard
          variant="subtle"
          className="w-96 px-4 py-3 flex items-center gap-3"
          depth="floating"
        >
          <Search className="w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search countries, events, or topics..."
            className="flex-1 bg-transparent text-white placeholder-white/40 outline-none"
          />
        </GlassCard>
      </div>
    </section>
  );
}