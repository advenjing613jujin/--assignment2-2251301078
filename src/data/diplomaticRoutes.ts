export type RouteType = 'cooperation' | 'trade' | 'summit';

export interface DiplomaticRoute {
  id: string;
  from: [number, number]; // [longitude, latitude]
  to: [number, number];
  type: RouteType;
  label: string;
}

export const routeTypeConfig: Record<RouteType, { color: string; opacity: number }> = {
  cooperation: { color: '#5ee7df', opacity: 0.12 },
  trade: { color: '#fbbf9a', opacity: 0.10 },
  summit: { color: '#a78bfa', opacity: 0.10 },
};

export const diplomaticRoutes: DiplomaticRoute[] = [
  {
    id: 'tokyo-seoul',
    from: [139.7, 35.7],
    to: [127.0, 37.6],
    type: 'cooperation',
    label: 'US-Japan-ROK Trilateral',
  },
  {
    id: 'beijing-hanoi',
    from: [116.4, 39.9],
    to: [105.8, 21.0],
    type: 'trade',
    label: 'Belt and Road Initiative',
  },
  {
    id: 'jakarta-canberra',
    from: [106.8, -6.2],
    to: [149.1, -35.3],
    type: 'cooperation',
    label: 'IA CEPA Trade Agreement',
  },
  {
    id: 'delhi-tokyo',
    from: [77.1, 28.6],
    to: [139.7, 35.7],
    type: 'cooperation',
    label: 'Special Strategic Partnership',
  },
  {
    id: 'singapore-wellington',
    from: [103.8, 1.4],
    to: [174.8, -41.3],
    type: 'trade',
    label: 'ANZSCEP Agreement',
  },
  {
    id: 'manila-taipei',
    from: [121.0, 14.6],
    to: [121.5, 25.0],
    type: 'trade',
    label: 'Regional Trade Corridor',
  },
  {
    id: 'bangkok-beijing',
    from: [100.5, 13.8],
    to: [116.4, 39.9],
    type: 'trade',
    label: 'BRI Rail Network',
  },
  {
    id: 'seoul-canberra',
    from: [127.0, 37.6],
    to: [149.1, -35.3],
    type: 'cooperation',
    label: 'Defense Cooperation Framework',
  },
  {
    id: 'tokyo-quad',
    from: [139.7, 35.7],
    to: [77.1, 28.6],
    type: 'summit',
    label: 'Quad Leaders\' Summit Route',
  },
  {
    id: 'suva-pacific',
    from: [178.4, -18.1],
    to: [144.8, -37.8],
    type: 'cooperation',
    label: 'Pacific Islands Forum Link',
  },
];
