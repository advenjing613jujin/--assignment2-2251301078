import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, ZoomControl, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { motion } from 'framer-motion';

// Fix for default markers in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface CountryData {
  id: string;
  name: string;
  lat: number;
  lng: number;
  capital: string;
  population: string;
  gdp: string;
}

// Mock data for Asia-Pacific countries
const asiaPacificCountries: CountryData[] = [
  { id: 'cn', name: 'China', lat: 35.8617, lng: 104.1954, capital: 'Beijing', population: '1.4B', gdp: '$17.7T' },
  { id: 'jp', name: 'Japan', lat: 36.2048, lng: 138.2529, capital: 'Tokyo', population: '125.8M', gdp: '$4.2T' },
  { id: 'kr', name: 'South Korea', lat: 35.9078, lng: 127.7669, capital: 'Seoul', population: '51.7M', gdp: '$1.8T' },
  { id: 'in', name: 'India', lat: 20.5937, lng: 78.9629, capital: 'New Delhi', population: '1.4B', gdp: '$3.7T' },
  { id: 'au', name: 'Australia', lat: -25.2744, lng: 133.7751, capital: 'Canberra', population: '25.7M', gdp: '$1.6T' },
  { id: 'id', name: 'Indonesia', lat: -0.7893, lng: 113.9213, capital: 'Jakarta', population: '273.5M', gdp: '$1.3T' },
  { id: 'my', name: 'Malaysia', lat: 4.2105, lng: 101.9758, capital: 'Kuala Lumpur', population: '32.4M', gdp: '$404B' },
  { id: 'ph', name: 'Philippines', lat: 12.8797, lng: 121.7740, capital: 'Manila', population: '109.6M', gdp: '$404B' },
  { id: 'th', name: 'Thailand', lat: 15.8700, lng: 100.9925, capital: 'Bangkok', population: '69.8M', gdp: '$546B' },
  { id: 'vn', name: 'Vietnam', lat: 14.0583, lng: 108.2772, capital: 'Hanoi', population: '97.3M', gdp: '$406B' },
  { id: 'sg', name: 'Singapore', lat: 1.3521, lng: 103.8198, capital: 'Singapore', population: '5.9M', gdp: '$397B' },
  { id: 'nz', name: 'New Zealand', lat: -40.9006, lng: 174.8860, capital: 'Wellington', population: '5.1M', gdp: '$214B' },
];

interface ActivityPoint {
  id: string;
  country: string;
  lat: number;
  lng: number;
  type: 'political' | 'economic' | 'diplomatic' | 'security';
  intensity: number;
  title: string;
  description: string;
}

// Generate mock activity points
const generateActivityPoints = (): ActivityPoint[] => {
  const points: ActivityPoint[] = [];

  asiaPacificCountries.forEach((country) => {
    // Add 2-4 random points per country
    const numPoints = Math.floor(Math.random() * 3) + 2;

    for (let i = 0; i < numPoints; i++) {
      const offsetLat = (Math.random() - 0.5) * 5; // ±2.5 degrees
      const offsetLng = (Math.random() - 0.5) * 5; // ±2.5 degrees

      const types: ActivityPoint['type'][] = ['political', 'economic', 'diplomatic', 'security'];
      const type = types[Math.floor(Math.random() * types.length)];

      points.push({
        id: `${country.id}-${i}`,
        country: country.name,
        lat: country.lat + offsetLat,
        lng: country.lng + offsetLng,
        type,
        intensity: Math.random(),
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} activity in ${country.name}`,
        description: `Recent ${type} development reported in ${country.name}. This initiative demonstrates regional cooperation and strategic importance.`
      });
    }
  });

  return points;
};

const activityColors = {
  political: '#3b82f6',   // Blue
  economic: '#10b981',    // Green
  diplomatic: '#8b5cf6',  // Purple
  security: '#ef4444',    // Red
};

const activityIcons = {
  political: '🏛️',
  economic: '💰',
  diplomatic: '🤝',
  security: '🛡️',
};

export function LeafletMap() {
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<ActivityPoint | null>(null);
  const [activityPoints] = useState(generateActivityPoints());
  const [filterType, setFilterType] = useState<string>('all');

  const filteredPoints = filterType === 'all'
    ? activityPoints
    : activityPoints.filter(p => p.type === filterType);

  return (
    <div className="w-full h-[90vh] relative">
      {/* Filter Panel */}
      <div className="absolute top-4 right-4 z-[1000] glass-panel rounded-xl p-4 w-64">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Filter Activities</h3>
        <div className="space-y-2">
          {['all', 'political', 'economic', 'diplomatic', 'security'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                filterType === type
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="mr-2">
                {type === 'all' ? '🌐 All' : `${activityIcons[type as keyof typeof activityIcons]} ${type}`}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="text-xs text-slate-500 mb-2">Legend</div>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(activityColors).map(([type, color]) => (
              <div key={type} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs text-slate-600 capitalize">
                  {type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Panel */}
      <div className="absolute bottom-4 right-4 z-[1000] glass-panel rounded-xl px-4 py-3">
        <div className="flex items-center gap-4 text-sm">
          <div>
            <span className="text-slate-600">Active Points:</span>
            <span className="font-semibold text-slate-800 ml-1">
              {filteredPoints.length}
            </span>
          </div>
          <div className="h-4 w-px bg-slate-300" />
          <div>
            <span className="text-slate-600">Countries:</span>
            <span className="font-semibold text-slate-800 ml-1">
              {asiaPacificCountries.length}
            </span>
          </div>
        </div>
      </div>

      {/* Map */}
      <MapContainer
        center={[15, 105]} // Center of Asia-Pacific
        zoom={3}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        <ZoomControl position="topright" />

        {/* Country Markers */}
        {asiaPacificCountries.map((country) => (
          <Marker
            key={country.id}
            position={[country.lat, country.lng]}
            eventHandlers={{
              click: () => setSelectedCountry(country),
            }}
          >
            <Popup
              maxWidth={250}
              className="glass-panel"
            >
              <div className="p-2">
                <h3 className="font-bold text-slate-800 mb-1">{country.name}</h3>
                <p className="text-xs text-slate-600 mb-2">{country.capital}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500">Population:</span>
                    <span className="font-medium text-slate-700 ml-1">{country.population}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">GDP:</span>
                    <span className="font-medium text-slate-700 ml-1">{country.gdp}</span>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Activity Point Markers */}
        {filteredPoints.map((point) => (
          <Marker
            key={point.id}
            position={[point.lat, point.lng]}
            icon={L.divIcon({
              html: `<div class="activity-marker" style="
                width: 24px;
                height: 24px;
                background: ${activityColors[point.type]};
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.2);
                border: 2px solid white;
                transition: all 0.3s ease;
                cursor: pointer;
              ">${activityIcons[point.type]}</div>`,
              className: 'activity-marker',
              iconSize: [24, 24],
              iconAnchor: [12, 12],
            })}
            eventHandlers={{
              click: () => setSelectedActivity(point),
            }}
          >
            <Popup
              maxWidth={280}
              className="glass-panel"
            >
              <div className="p-3">
                <div className="flex items-start gap-2 mb-2">
                  <div
                    className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0"
                    style={{ backgroundColor: activityColors[point.type] }}
                  />
                  <h3 className="font-semibold text-slate-800 text-sm">{point.title}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-2">
                  {point.description}
                </p>
                <div className="flex justify-between items-center text-xs">
                  <span className="px-2 py-1 rounded bg-white/50 text-slate-700">
                    {point.intensity > 0.7 ? 'High' : point.intensity > 0.4 ? 'Medium' : 'Low'} intensity
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    View Details →
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Selected Country Detail Panel */}
      {selectedCountry && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="absolute bottom-4 left-4 z-[1000] glass-panel rounded-xl p-6 w-96"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-1">
                {selectedCountry.name}
              </h3>
              <p className="text-sm text-slate-600">
                {selectedCountry.capital}
              </p>
            </div>
            <button
              onClick={() => setSelectedCountry(null)}
              className="p-2 rounded-lg hover:bg-white/50 transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white/50 rounded-lg p-3">
              <div className="text-xs text-slate-600 mb-1">Population</div>
              <div className="text-lg font-semibold text-slate-800">
                {selectedCountry.population}
              </div>
            </div>
            <div className="bg-white/50 rounded-lg p-3">
              <div className="text-xs text-slate-600 mb-1">GDP</div>
              <div className="text-lg font-semibold text-slate-800">
                {selectedCountry.gdp}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors">
              View Profile
            </button>
            <button className="flex-1 px-4 py-2 glass-subtle text-slate-700 text-sm rounded-lg hover:bg-white/50 transition-colors">
              Export Data
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}