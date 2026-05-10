# Asia-Pacific Observatory

A modern interactive web platform for visualizing Asia-Pacific public affairs, elections, regional news, and international cooperation.

## Design Philosophy

- **Calm & Elegant**: Deep navy palette with refined glassmorphism
- **Editorial Quality**: Clean typography inspired by Financial Times visual journalism
- **Immersive**: Atmospheric backgrounds with subtle depth effects
- **Accessible**: High contrast, clear hierarchy, semantic markup

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4.x with custom glassmorphism utilities
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Maps**: D3.js + TopoJSON (ready for integration)

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Glassmorphism UI primitives
│   │   ├── GlassCard.tsx
│   │   ├── GlassButton.tsx
│   │   ├── GlassPanel.tsx
│   │   ├── GlassTooltip.tsx
│   │   └── GlassNavigation.tsx
│   ├── Navigation.tsx      # Main navigation header
│   ├── HeroSection.tsx     # Landing hero with stats
│   ├── MapContainer.tsx    # Map UI shell with controls
│   ├── TimelineSection.tsx # Interactive timeline
│   ├── NewsSection.tsx     # News feed with filters
│   └── Sidebar.tsx         # Slide-out panel
├── types/
│   └── index.ts            # TypeScript definitions
├── utils/
│   └── cn.ts               # Tailwind class merging
├── App.tsx                 # Main application
├── App.css                 # App-specific styles
└── index.css               # Global styles + glassmorphism utilities
```

## Design System

### Colors
- **Background**: `#020617` (deep navy)
- **Surface**: `#0f172a` (elevated panels)
- **Glass**: `rgba(255, 255, 255, 0.06)` with blur
- **Accent**: `#38bdf8` (cyan) for interactions
- **Text Primary**: `#f8fafc` (off-white)
- **Text Secondary**: `#94a3b8` (muted blue-gray)

### Glassmorphism Variants
- `glass`: Standard frosted panel
- `glass-light`: Elevated, brighter variant
- `glass-subtle`: Minimal, low-contrast
- `glass-floating`: High elevation with strong shadow
- `glass-panel`: Large container panels

### Typography
- **Font**: SF Pro Display (system fallback)
- **Display**: Tight tracking (-0.02em to -0.03em)
- **Body**: 1.6 line-height for readability

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Features

### Navigation
- Floating glass navigation bar with section tabs
- Smooth active state transitions
- Responsive mobile layout

### Hero Section
- Animated atmospheric background
- Key statistics display
- Call-to-action buttons

### Map Container
- Layer switcher (Elections, Economy, Diplomacy)
- Zoom and fullscreen controls
- Search bar
- Collapsible info panel

### Timeline
- Year selector with navigation
- Event cards with type indicators
- Color-coded categories
- Interactive selection

### News Feed
- Category filtering
- Importance indicators
- Featured analysis section
- Hover interactions

## Future Integration Points

The UI is built with placeholders ready for:
- D3.js map visualization
- Real-time data feeds
- Election data APIs
- Country profile databases

## License

MIT
