export type Region =
  | 'east-asia'
  | 'southeast-asia'
  | 'south-asia'
  | 'oceania'
  | 'pacific'
  | 'central-asia';

export interface CountryInfo {
  name: string;
  region: Region;
  code: string; // ISO 3166-1 alpha-3
  centroid: [number, number]; // [longitude, latitude]
}

// ISO 3166-1 numeric code → country info
// Keys are string versions of the numeric codes used in world-atlas
export const asiaPacificCountries: Map<string, CountryInfo> = new Map([
  // East Asia
  ['156', { name: 'China', region: 'east-asia', code: 'CHN', centroid: [104.2, 35.9] }],
  ['392', { name: 'Japan', region: 'east-asia', code: 'JPN', centroid: [138.3, 36.2] }],
  ['410', { name: 'South Korea', region: 'east-asia', code: 'KOR', centroid: [127.8, 35.9] }],
  ['408', { name: 'North Korea', region: 'east-asia', code: 'PRK', centroid: [127.5, 40.3] }],
  ['496', { name: 'Mongolia', region: 'east-asia', code: 'MNG', centroid: [103.8, 46.9] }],
  ['158', { name: 'Taiwan', region: 'east-asia', code: 'TWN', centroid: [121.0, 23.7] }],

  // Southeast Asia
  ['704', { name: 'Vietnam', region: 'southeast-asia', code: 'VNM', centroid: [108.3, 14.1] }],
  ['764', { name: 'Thailand', region: 'southeast-asia', code: 'THA', centroid: [100.5, 13.8] }],
  ['608', { name: 'Philippines', region: 'southeast-asia', code: 'PHL', centroid: [122.0, 12.9] }],
  ['360', { name: 'Indonesia', region: 'southeast-asia', code: 'IDN', centroid: [113.9, -0.8] }],
  ['458', { name: 'Malaysia', region: 'southeast-asia', code: 'MYS', centroid: [109.7, 4.2] }],
  ['702', { name: 'Singapore', region: 'southeast-asia', code: 'SGP', centroid: [103.8, 1.4] }],
  ['104', { name: 'Myanmar', region: 'southeast-asia', code: 'MMR', centroid: [96.0, 21.9] }],
  ['418', { name: 'Laos', region: 'southeast-asia', code: 'LAO', centroid: [102.5, 19.9] }],
  ['116', { name: 'Cambodia', region: 'southeast-asia', code: 'KHM', centroid: [104.9, 12.6] }],
  ['096', { name: 'Brunei', region: 'southeast-asia', code: 'BRN', centroid: [114.7, 4.5] }],
  ['626', { name: 'Timor-Leste', region: 'southeast-asia', code: 'TLS', centroid: [126.0, -8.9] }],

  // South Asia
  ['356', { name: 'India', region: 'south-asia', code: 'IND', centroid: [78.9, 20.6] }],
  ['050', { name: 'Bangladesh', region: 'south-asia', code: 'BGD', centroid: [90.4, 23.7] }],
  ['524', { name: 'Nepal', region: 'south-asia', code: 'NPL', centroid: [84.1, 28.4] }],
  ['070', { name: 'Bhutan', region: 'south-asia', code: 'BTN', centroid: [90.4, 27.5] }],
  ['144', { name: 'Sri Lanka', region: 'south-asia', code: 'LKA', centroid: [80.8, 7.9] }],
  ['462', { name: 'Maldives', region: 'south-asia', code: 'MDV', centroid: [73.2, 3.2] }],
  ['586', { name: 'Pakistan', region: 'south-asia', code: 'PAK', centroid: [69.3, 30.4] }],

  // Oceania
  ['036', { name: 'Australia', region: 'oceania', code: 'AUS', centroid: [133.8, -25.3] }],
  ['554', { name: 'New Zealand', region: 'oceania', code: 'NZL', centroid: [174.9, -40.9] }],
  ['598', { name: 'Papua New Guinea', region: 'oceania', code: 'PNG', centroid: [143.9, -6.3] }],
  ['548', { name: 'Vanuatu', region: 'oceania', code: 'VUT', centroid: [167.0, -16.0] }],
  ['540', { name: 'New Caledonia', region: 'oceania', code: 'NCL', centroid: [165.6, -21.3] }],
  ['242', { name: 'Fiji', region: 'oceania', code: 'FJI', centroid: [179.4, -17.7] }],
  ['090', { name: 'Solomon Islands', region: 'oceania', code: 'SLB', centroid: [160.2, -9.6] }],

  // Pacific
  ['585', { name: 'Palau', region: 'pacific', code: 'PLW', centroid: [134.6, 7.5] }],
  ['583', { name: 'Micronesia', region: 'pacific', code: 'FSM', centroid: [150.6, 6.9] }],
  ['331', { name: 'Kiribati', region: 'pacific', code: 'KIR', centroid: [173.0, 1.4] }],
  ['580', { name: 'N. Mariana Islands', region: 'pacific', code: 'MNP', centroid: [145.7, 15.2] }],
  ['584', { name: 'Marshall Islands', region: 'pacific', code: 'MHL', centroid: [171.2, 7.1] }],
  ['184', { name: 'Cook Islands', region: 'pacific', code: 'COK', centroid: [-159.8, -21.2] }],
  ['520', { name: 'Nauru', region: 'pacific', code: 'NRU', centroid: [166.9, -0.5] }],
  ['570', { name: 'Niue', region: 'pacific', code: 'NIU', centroid: [-169.9, -19.1] }],
  ['882', { name: 'Samoa', region: 'pacific', code: 'WSM', centroid: [-172.1, -13.8] }],
  ['776', { name: 'Tonga', region: 'pacific', code: 'TON', centroid: [-175.2, -21.2] }],
  ['798', { name: 'Tuvalu', region: 'pacific', code: 'TUV', centroid: [179.4, -8.5] }],

  // Central Asia
  ['398', { name: 'Kazakhstan', region: 'central-asia', code: 'KAZ', centroid: [66.9, 48.0] }],
  ['860', { name: 'Uzbekistan', region: 'central-asia', code: 'UZB', centroid: [64.6, 41.4] }],
  ['762', { name: 'Turkmenistan', region: 'central-asia', code: 'TKM', centroid: [59.6, 39.1] }],
  ['417', { name: 'Kyrgyzstan', region: 'central-asia', code: 'KGZ', centroid: [74.8, 41.2] }],
  ['795', { name: 'Tajikistan', region: 'central-asia', code: 'TJK', centroid: [71.3, 38.9] }],
]);

export const regionColors: Record<Region, { fill: string; stroke: string; label: string }> = {
  'east-asia': {
    fill: 'rgba(94, 231, 223, 0.06)',
    stroke: 'rgba(94, 231, 223, 0.15)',
    label: 'East Asia',
  },
  'southeast-asia': {
    fill: 'rgba(167, 139, 250, 0.06)',
    stroke: 'rgba(167, 139, 250, 0.15)',
    label: 'Southeast Asia',
  },
  'south-asia': {
    fill: 'rgba(52, 211, 153, 0.06)',
    stroke: 'rgba(52, 211, 153, 0.15)',
    label: 'South Asia',
  },
  'oceania': {
    fill: 'rgba(251, 191, 154, 0.06)',
    stroke: 'rgba(251, 191, 154, 0.15)',
    label: 'Oceania',
  },
  'pacific': {
    fill: 'rgba(125, 211, 252, 0.05)',
    stroke: 'rgba(125, 211, 252, 0.15)',
    label: 'Pacific',
  },
  'central-asia': {
    fill: 'rgba(251, 191, 36, 0.05)',
    stroke: 'rgba(251, 191, 36, 0.15)',
    label: 'Central Asia',
  },
};

export const apacNumericCodes = new Set(asiaPacificCountries.keys());
