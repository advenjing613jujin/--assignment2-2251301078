import type { NewsItem, TimelineEvent } from '../types';

// 新闻数据服务
export const newsService = {
  async getNews(category?: string): Promise<NewsItem[]> {
    // 模拟 API 调用延迟
    await new Promise(resolve => setTimeout(resolve, 300));

    const mockNews: NewsItem[] = [
      {
        id: '1',
        headline: 'ASEAN Chairmanship Transitions to Malaysia Under Maritime Security Agenda',
        summary: 'Malaysia takes over ASEAN chairmanship with focus on maritime security cooperation and digital economy integration across Southeast Asia.',
        category: category === 'all' || !category ? 'diplomacy' : category,
        region: 'Southeast Asia',
        timeAgo: '2 hours ago',
        importance: 'high',
        readingTime: 5,
      },
      {
        id: '2',
        headline: 'Japan Dissolves Lower House Ahead of Snap General Election',
        summary: 'Japanese Prime Minister announces dissolution of the House of Representatives, setting the stage for national elections in July.',
        category: category === 'all' || !category ? 'election' : category,
        region: 'East Asia',
        timeAgo: '5 hours ago',
        importance: 'high',
        readingTime: 3,
      },
      {
        id: '3',
        headline: 'CPTPP Expansion Talks Advance With Five Applicant Economies',
        summary: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership negotiations progress with new member applications from India, South Korea, and others.',
        category: category === 'all' || !category ? 'policy' : category,
        region: 'Multiple',
        timeAgo: '8 hours ago',
        importance: 'medium',
        readingTime: 7,
      },
      {
        id: '4',
        headline: 'China Announces New Economic Stimulus Package Amid Slowdown',
        summary: 'Beijing unveils ¥1 trillion infrastructure investment plan to boost economic growth and address industrial overcapacity.',
        category: category === 'all' || !category ? 'economy' : category,
        region: 'East Asia',
        timeAgo: '12 hours ago',
        importance: 'high',
        readingTime: 4,
      },
      {
        id: '5',
        headline: 'Quad Nations Conclude Joint Naval Exercise in South China Sea',
        summary: 'Australia, India, Japan, and US conduct multi-domain military drills as part of regional security cooperation framework.',
        category: category === 'all' || !category ? 'security' : category,
        region: 'Southeast Asia',
        timeAgo: '1 day ago',
        importance: 'medium',
        readingTime: 6,
      },
      {
        id: '6',
        headline: 'South Korea Proposes Reopening Inter-Korean Communication Channels',
        summary: 'Seoul offers to resume dialogue with North Korea through existing hotlines and ministerial-level meetings.',
        category: category === 'all' || !category ? 'diplomacy' : category,
        region: 'East Asia',
        timeAgo: '1 day ago',
        importance: 'medium',
        readingTime: 4,
      },
      {
        id: '7',
        headline: 'India and Australia Sign Bilateral Trade Agreement',
        summary: 'New trade pact strengthens economic ties between India and Australia with reduced tariffs on key sectors.',
        category: category === 'all' || !category ? 'economy' : category,
        region: 'South Asia',
        timeAgo: '2 days ago',
        importance: 'significant',
        readingTime: 5,
      },
      {
        id: '8',
        headline: 'Pacific Island Nations Call for Climate Change Action at UN',
        summary: 'Coalition of Pacific nations urges global community to increase climate funding and emission targets.',
        category: category === 'all' || !category ? 'policy' : category,
        region: 'Oceania',
        timeAgo: '2 days ago',
        importance: 'high',
        readingTime: 6,
      },
      {
        id: '9',
        headline: 'Singapore Hosts Regional Cybersecurity Summit',
        summary: 'Southeast Asian nations collaborate on digital security frameworks and cyber threat response protocols.',
        category: category === 'all' || !category ? 'security' : category,
        region: 'Southeast Asia',
        timeAgo: '3 days ago',
        importance: 'medium',
        readingTime: 7,
      },
    ];

    return mockNews.filter(news => category === 'all' || !category || news.category === category);
  },

  async getNewsCategories() {
    return [
      { id: 'all', label: 'All News', icon: '📰' },
      { id: 'diplomacy', label: 'Diplomacy', icon: '🤝' },
      { id: 'election', label: 'Elections', icon: '🗳️' },
      { id: 'policy', label: 'Policy', icon: '📋' },
      { id: 'economy', label: 'Economy', icon: '💰' },
      { id: 'security', label: 'Security', icon: '🛡️' },
    ];
  }
};

// 时间轴数据服务
export const timelineService = {
  async getTimelineEvents(year?: number): Promise<TimelineEvent[]> {
    await new Promise(resolve => setTimeout(resolve, 400));

    const mockEvents: TimelineEvent[] = [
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
        importance: 'major',
        impact: 'high',
      },
      {
        id: '8',
        date: '15',
        month: 'AUG',
        title: 'New Delhi G20 Summit',
        type: 'summit',
        country: 'India',
        description: 'India hosts G20 summit with focus on digital transformation and green energy',
        importance: 'major',
        impact: 'high',
      },
      {
        id: '9',
        date: '30',
        month: 'SEP',
        title: 'China-US Strategic Economic Dialogue',
        type: 'diplomacy',
        country: 'Beijing',
        description: 'High-level talks between Washington and Beijing on trade and technology issues',
        importance: 'significant',
        impact: 'high',
      },
      {
        id: '10',
        date: '18',
        month: 'OCT',
        title: 'Indonesian Presidential Election',
        type: 'election',
        country: 'Indonesia',
        description: 'Indonesia holds presidential elections with climate change as key issue',
        importance: 'major',
        impact: 'high',
      },
      {
        id: '11',
        date: '22',
        month: 'NOV',
        title: 'APEC Leaders\' Meeting',
        type: 'summit',
        country: 'San Francisco',
        description: 'Asia-Pacific Economic Cooperation forum discusses regional economic integration',
        importance: 'major',
        impact: 'medium',
      },
      {
        id: '12',
        date: '05',
        month: 'DEC',
        title: 'ASEAN Commemorative Summit',
        type: 'summit',
        country: 'Jakarta',
        description: 'ASEAN celebrates 50th anniversary with focus on community building',
        importance: 'significant',
        impact: 'medium',
      },
    ];

    return mockEvents;
  },

  async getTimelineYears() {
    return [2024, 2023, 2022, 2021];
  }
};