# Asia-Pacific Public Affairs Platform

A modern interactive platform focused on Asia-Pacific regional affairs, elections, government transitions, and international cooperation.

## Project Structure

```
asia-pacific-platform/
├── frontend/           # React + TypeScript frontend
├── backend/           # Node.js + Express backend
├── database/          # Database migrations and seeds
└── deployment/        # Deployment configurations
```

## Features

### Core Features
- **Interactive Regional Map**: Explore Asia-Pacific with country highlighting and event markers
- **Timeline Visualization**: Cinematic horizontal timeline of elections, summits, and policy developments
- **Country Profiles**: Detailed information about each country in the region
- **News Aggregation**: Curated news headlines and summaries from legitimate sources
- **Anonymous Discussions**: Community discussions with anonymous handles and moderation
- **Real-time Updates**: Live updates on elections and regional events

### Technical Stack

#### Frontend
- **React 19** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **D3.js** for data visualization
- **Lucide React** for icons

#### Backend
- **Node.js** with TypeScript
- **Express.js** web framework
- **Prisma ORM** for database access
- **PostgreSQL** database
- **JWT** for authentication
- **Helmet** for security

#### Design
- **Apple-style glassmorphism** UI
- **Spatial interface** inspired by visionOS
- **Calm color palette** with navy and cyan accents
- **Cinematic transitions** and micro-interactions

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd asia-pacific-platform
   ```

2. **Set up the database**
   ```bash
   # Install PostgreSQL and create database
   createdb asia_pacific_platform
   
   # Copy environment file
   cp backend/.env.example backend/.env
   
   # Update database URL in .env
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Generate Prisma client
   npm run prisma:generate
   
   # Run migrations
   npm run prisma:migrate
   
   # Seed database with initial data
   npm run prisma:seed
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start Backend** (from backend directory)
   ```bash
   npm run dev
   # Server runs on http://localhost:3001
   ```

2. **Start Frontend** (from frontend directory)
   ```bash
   npm run dev
   # App runs on http://localhost:5173
   ```

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
DATABASE_URL="postgresql://username:password@localhost:5432/asia_pacific_platform"
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d
```

## Development Workflow

### Adding New Countries
1. Update the Prisma schema if needed
2. Add country data to `backend/prisma/seed.ts`
3. Run `npm run prisma:seed`

### API Development
- APIs are organized in `backend/src/routes/`
- Controllers are in `backend/src/controllers/`
- Middleware in `backend/src/middleware/`

### Frontend Development
- Components are in `src/components/`
- Pages in `src/pages/`
- Utilities in `src/utils/`

## Database Schema

### Core Models
- **Country**: Country information and metadata
- **Election**: Election data and results
- **News**: Aggregated news articles
- **User**: Anonymous user accounts
- **Discussion**: Discussion threads
- **Reply**: Thread replies
- **TimelineEvent**: Historical events

## Deployment

### Frontend Build
```bash
cd frontend
npm run build
```

### Backend Build
```bash
cd backend
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For support and questions, please open an issue in the repository.