// ================================================
// ASIA-PACIFIC POLITICAL OBSERVATORY
// Type Definitions
// ================================================

// ===== Country Types =====
export interface Country {
  id: string;
  name: string;
  nameLocal?: string;
  code: string; // ISO 3166-1 alpha-3
  region: Region;
  coordinates: [number, number]; // [longitude, latitude]
  government: Government;
  election?: Election;
  diplomaticRelations: DiplomaticRelation[];
}

export type Region =
  | 'east-asia'
  | 'southeast-asia'
  | 'south-asia'
  | 'oceania'
  | 'pacific'
  | 'north-america'; // For US involvement

export interface Government {
  type: GovernmentType;
  leader: string;
  leaderTitle: string;
  rulingParty?: string;
  rulingParties?: string[]; // For coalition governments
  inPowerSince: string; // ISO date
  nextElection?: string; // ISO date
  system: 'presidential' | 'parliamentary' | 'semi-presidential' | 'authoritarian' | 'monarchy' | 'single-party';
}

export type GovernmentType =
  | 'democracy'
  | 'republic'
  | 'constitutional-monarchy'
  | 'authoritarian'
  | 'hybrid'
  | 'transitional';

// ===== Election Types =====
export interface Election {
  id: string;
  type: ElectionType;
  date: string; // ISO date
  status: ElectionStatus;
  results?: ElectionResults;
  nextElectionDate?: string;
  turnout?: number; // Percentage
  description?: string;
}

export type ElectionType =
  | 'presidential'
  | 'parliamentary'
  | 'legislative'
  | 'local'
  | 'referendum';

export type ElectionStatus =
  | 'upcoming'
  | 'ongoing'
  | 'completed'
  | 'disputed';

export interface ElectionResults {
  winner?: string;
  winnerParty?: string;
  voteShare?: number;
  seats?: number;
  totalSeats?: number;
  coalitionParties?: string[];
}

// ===== Diplomatic Types =====
export interface DiplomaticRelation {
  targetCountryId: string;
  type: RelationType;
  strength: number; // 1-10 scale
  description?: string;
  treaties?: string[];
  established?: string; // ISO date
  recentEvents?: DiplomaticEvent[];
}

export type RelationType =
  | 'alliance'
  | 'strategic-partnership'
  | 'trade-partnership'
  | 'neutral'
  | 'tense'
  | 'hostile'
  | 'disputed';

export interface DiplomaticEvent {
  id: string;
  date: string;
  type: EventType;
  title: string;
  description: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
}

// ===== Timeline Event Types =====
export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: EventType;
  countries: string[]; // Country IDs
  severity?: 'low' | 'medium' | 'high' | 'critical';
  source?: string;
  tags?: string[];
}

export type EventType =
  | 'election'
  | 'summit'
  | 'diplomatic'
  | 'conflict'
  | 'trade'
  | 'sanction'
  | 'transition'
  | 'treaty'
  | 'crisis';

// ===== News Types =====
export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  category: string;
  region: string;
  timeAgo: string;
  importance: 'high' | 'medium' | 'low';
  readingTime: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content?: string;
  source: NewsSource;
  publishedAt: string;
  url?: string;
  countries: string[]; // Country IDs
  topics: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  relevance: number; // 0-1
}

export interface NewsSource {
  name: string;
  url: string;
  bias?: 'left' | 'center-left' | 'center' | 'center-right' | 'right';
  reliability: 'high' | 'medium' | 'low';
}

// ===== Map Types =====
export interface MapViewport {
  center: [number, number];
  zoom: number;
  pitch?: number;
  bearing?: number;
}

export interface MapLayer {
  id: string;
  type: 'elections' | 'diplomacy' | 'conflicts' | 'trade' | 'none';
  visible: boolean;
  opacity: number;
}

// ===== UI Types =====
export interface PanelState {
  id: string;
  isOpen: boolean;
  position: 'left' | 'right' | 'bottom' | 'floating';
  size: 'compact' | 'normal' | 'expanded';
}

export interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  content: React.ReactNode;
}

// ===== Statistics Types =====
export interface RegionStats {
  region: Region;
  totalCountries: number;
  democracies: number;
  upcomingElections: number;
  ongoingConflicts: number;
  totalPopulation?: number;
  gdp?: number;
}

export interface GlobalStats {
  totalCountries: number;
  electionsThisYear: number;
  ongoingConflicts: number;
  diplomaticEvents: number;
  lastUpdated: string;
}

// Re-export country-specific types
export type {
  Country as CountryDetail,
  Election as ElectionDetail,
  Candidate,
  ElectionResult,
  NewsArticle as NewsArticleDetail,
  TimelineEvent as TimelineEventDetail,
  RegionalData,
  RegionalStatistics,
  MapViewState,
} from './country';
