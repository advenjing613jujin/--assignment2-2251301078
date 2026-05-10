import { motion } from 'framer-motion';
import { ArrowRight, Globe, BarChart3, Users } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';

const HomePage = () => {
  const features = [
    {
      icon: Globe,
      title: 'Regional Coverage',
      description: 'Comprehensive analysis of 25+ Asia-Pacific nations',
    },
    {
      icon: BarChart3,
      title: 'Data Visualization',
      description: 'Interactive maps and timeline visualizations',
    },
    {
      icon: Users,
      title: 'Political Intelligence',
      description: 'Elections, diplomacy, and international relations',
    },
  ];

  const stats = [
    { label: 'Countries', value: '25+' },
    { label: 'Elections', value: '12' },
    { label: 'News Sources', value: '100+' },
    { label: 'Data Points', value: '10K+' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Asia-Pacific
            <span className="block gradient-text">Observatory</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Real-time insights into political affairs, elections, and international cooperation
            across the Asia-Pacific region
          </p>
          <GlassButton
            variant="primary"
            className="px-8 py-3 flex items-center gap-2 mx-auto"
          >
            Explore Data
            <ArrowRight className="w-4 h-4" />
          </GlassButton>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <GlassCard
              key={stat.label}
              variant="glass-smooth"
              className="p-6 text-center"
              hover={false}
            >
              <div className="text-3xl font-bold text-blue-500 mb-2">{stat.value}</div>
              <div className="text-gray-700">{stat.label}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12 gradient-text">What We Offer</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
            >
              <GlassCard variant="glass" className="p-8">
                <feature.icon className="w-12 h-12 text-blue-500 mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Updates */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12 gradient-text">Recent Updates</h2>
        <GlassCard variant="glass-smooth" className="p-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">General Election Updates</div>
                <div className="text-sm text-gray-600">5 new election profiles added</div>
              </div>
              <div className="text-sm text-gray-500">2 hours ago</div>
            </div>
            <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">Diplomatic Relations</div>
                <div className="text-sm text-gray-600">3 new bilateral agreements</div>
              </div>
              <div className="text-sm text-gray-500">1 day ago</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">Data Sources</div>
                <div className="text-sm text-gray-600">15 news sources updated</div>
              </div>
              <div className="text-sm text-gray-500">2 days ago</div>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
};

export default HomePage;