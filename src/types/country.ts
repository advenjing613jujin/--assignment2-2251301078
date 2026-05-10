export interface Country {
  id: string;
  name: string;
  nameZh?: string;
  code: string;
  capital: string;
  population: number;
  area: number;
  region: 'east-asia' | 'southeast-asia' | 'south-asia' | 'oceania' | 'pacific' | 'central-asia';
  coordinates: {
    latitude: number;
    longitude: number;
  };
  government: {
    type: string;
    leader: string;
    system: string;
  };
  economy: {
    gdpUsd: number;
    gdpPerCapita: number;
    currency: string;
    majorSectors: string[];
  };
  elections?: Election[];
  internationalOrganizations: string[];
  diplomaticRelations: {
    allies: string[];
    partners: string[];
    tensions: string[];
  };
  lastUpdated: string;
}

export interface Election {
  id: string;
  type: 'presidential' | 'parliamentary' | 'local' | 'referendum';
  date: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  title: string;
  description?: string;
  candidates?: Candidate[];
  results?: ElectionResult;
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  incumbent?: boolean;
  votes?: number;
  percentage?: number;
}

export interface ElectionResult {
  winner: string;
  turnout: number;
  voteCounts: Record<string, number>;
}

export interface NewsArticle {
  id: string;
  headline: string;
  summary: string;
  content: string;
  source: string;
  author?: string;
  publishedAt: string;
  category: 'election' | 'policy' | 'diplomacy' | 'economy' | 'security' | 'social';
  countries: string[];
  tags: string[];
  imageUrl?: string;
  importance: 'high' | 'medium' | 'low';
}

export interface TimelineEvent {
  id: string;
  date: string;
  endDate?: string;
  title: string;
  description: string;
  type: 'election' | 'summit' | 'policy' | 'crisis' | 'agreement' | 'milestone';
  countries: string[];
  importance: 'major' | 'significant' | 'minor';
}

export interface RegionalData {
  countries: Country[];
  articles: NewsArticle[];
  events: TimelineEvent[];
  statistics: RegionalStatistics;
}

export interface RegionalStatistics {
  totalPopulation: number;
  totalGDP: number;
  upcomingElections: number;
  activeConflicts: number;
  tradeAgreements: number;
}

export interface MapViewState {
  center: [number, number];
  zoom: number;
  selectedCountry?: string;
  hoveredCountry?: string;
}
