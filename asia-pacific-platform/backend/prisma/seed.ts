import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create countries
  const countries = [
    {
      name: 'Japan',
      code: 'JP',
      capital: 'Tokyo',
      region: 'East Asia',
      subregion: 'Japan',
      population: 125800000,
      area: 377975,
      government: 'Constitutional Monarchy',
      leader: 'Fumio Kishida',
      flag: '🇯🇵',
      mapPosition: {
        type: 'Point',
        coordinates: [138.2529, 35.6762]
      }
    },
    {
      name: 'South Korea',
      code: 'KR',
      capital: 'Seoul',
      region: 'East Asia',
      subregion: 'Korea',
      population: 51780000,
      area: 100210,
      government: 'Unitary Republic',
      leader: 'Yoon Suk Yeol',
      flag: '🇰🇷',
      mapPosition: {
        type: 'Point',
        coordinates: [126.9780, 37.5665]
      }
    },
    {
      name: 'China',
      code: 'CN',
      capital: 'Beijing',
      region: 'East Asia',
      subregion: 'Eastern Asia',
      population: 1412000000,
      area: 9596961,
      government: 'Unitary Socialist Republic',
      leader: 'Xi Jinping',
      flag: '🇨🇳',
      mapPosition: {
        type: 'Point',
        coordinates: [116.4074, 39.9042]
      }
    },
    {
      name: 'Taiwan',
      code: 'TW',
      capital: 'Taipei',
      region: 'East Asia',
      subregion: 'Taiwan',
      population: 23800000,
      area: 36193,
      government: 'Unitary Semi-Presidential Republic',
      leader: 'Lai Ching-te',
      flag: '🇹🇼',
      mapPosition: {
        type: 'Point',
        coordinates: [121.5654, 25.0330]
      }
    },
    {
      name: 'Philippines',
      code: 'PH',
      capital: 'Manila',
      region: 'Southeast Asia',
      subregion: 'Maritime Southeast Asia',
      population: 117600000,
      area: 300000,
      government: 'Unitary Presidential Republic',
      leader: 'Bongbong Marcos',
      flag: '🇵🇭',
      mapPosition: {
        type: 'Point',
        coordinates: [120.9842, 14.5995]
      }
    },
    {
      name: 'Vietnam',
      code: 'VN',
      capital: 'Hanoi',
      region: 'Southeast Asia',
      subregion: 'Mainland Southeast Asia',
      population: 98900000,
      area: 331212,
      government: 'Unitary Socialist Republic',
      leader: 'Nguyen Phu Trong',
      flag: '🇻🇳',
      mapPosition: {
        type: 'Point',
        coordinates: [105.8342, 21.0278]
      }
    },
    {
      name: 'Thailand',
      code: 'TH',
      capital: 'Bangkok',
      region: 'Southeast Asia',
      subregion: 'Mainland Southeast Asia',
      population: 71000000,
      area: 513120,
      government: 'Unitary Constitutional Monarchy',
      leader: 'Srettha Thavisin',
      flag: '🇹🇭',
      mapPosition: {
        type: 'Point',
        coordinates: [100.8328, 15.1299]
      }
    },
    {
      name: 'Indonesia',
      code: 'ID',
      capital: 'Jakarta',
      region: 'Southeast Asia',
      subregion: 'Maritime Southeast Asia',
      population: 277500000,
      area: 1904569,
      government: 'Unitary Presidential Republic',
      leader: 'Joko Widodo',
      flag: '🇮🇩',
      mapPosition: {
        type: 'Point',
        coordinates: [106.8456, -6.2088]
      }
    },
    {
      name: 'Malaysia',
      code: 'MY',
      capital: 'Kuala Lumpur',
      region: 'Southeast Asia',
      subregion: 'Maritime Southeast Asia',
      population: 35000000,
      area: 330803,
      government: 'Federal Constitutional Monarchy',
      leader: 'Anwar Ibrahim',
      flag: '🇲🇾',
      mapPosition: {
        type: 'Point',
        coordinates: [101.9758, 3.1390]
      }
    },
    {
      name: 'Singapore',
      code: 'SG',
      capital: 'Singapore',
      region: 'Southeast Asia',
      subregion: 'Maritime Southeast Asia',
      population: 5900000,
      area: 728,
      government: 'Unitary Parliamentary Republic',
      leader: 'Lawrence Wong',
      flag: '🇸🇬',
      mapPosition: {
        type: 'Point',
        coordinates: [103.8198, 1.3521]
      }
    },
    {
      name: 'Australia',
      code: 'AU',
      capital: 'Canberra',
      region: 'Oceania',
      subregion: 'Australia and New Zealand',
      population: 26700000,
      area: 7692024,
      government: 'Federal Constitutional Monarchy',
      leader: 'Anthony Albanese',
      flag: '🇦🇺',
      mapPosition: {
        type: 'Point',
        coordinates: [149.1300, -35.2809]
      }
    },
    {
      name: 'New Zealand',
      code: 'NZ',
      capital: 'Wellington',
      region: 'Oceania',
      subregion: 'Australia and New Zealand',
      population: 5230000,
      area: 270467,
      government: 'Unitary Constitutional Monarchy',
      leader: 'Christopher Luxon',
      flag: '🇳🇿',
      mapPosition: {
        type: 'Point',
        coordinates: [174.7832, -41.2865]
      }
    },
    {
      name: 'India',
      code: 'IN',
      capital: 'New Delhi',
      region: 'South Asia',
      subregion: 'Southern Asia',
      population: 1428000000,
      area: 3287263,
      government: 'Federal Parliamentary Republic',
      leader: 'Narendra Modi',
      flag: '🇮🇳',
      mapPosition: {
        type: 'Point',
        coordinates: [77.2090, 28.6139]
      }
    },
    {
      name: 'Pakistan',
      code: 'PK',
      capital: 'Islamabad',
      region: 'South Asia',
      subregion: 'Southern Asia',
      population: 241500000,
      area: 881913,
      government: 'Federal Parliamentary Republic',
      leader: 'Shehbaz Sharif',
      flag: '🇵🇰',
      mapPosition: {
        type: 'Point',
        coordinates: [73.0243, 33.6844]
      }
    },
    {
      name: 'Bangladesh',
      code: 'BD',
      capital: 'Dhaka',
      region: 'South Asia',
      subregion: 'Southern Asia',
      population: 173000000,
      area: 148460,
      government: 'Unitary Parliamentary Republic',
      leader: 'Sheikh Hasina',
      flag: '🇧🇩',
      mapPosition: {
        type: 'Point',
        coordinates: [90.4125, 23.8103]
      }
    },
    {
      name: 'Sri Lanka',
      code: 'LK',
      capital: 'Colombo',
      region: 'South Asia',
      subregion: 'Southern Asia',
      population: 22700000,
      area: 65610,
      government: 'Unitary Semi-Presidential Republic',
      leader: 'Anura Kumara Dissanayake',
      flag: '🇱🇰',
      mapPosition: {
        type: 'Point',
        coordinates: [79.8817, 6.9271]
      }
    },
  ];

  // Create countries
  for (const country of countries) {
    await prisma.country.upsert({
      where: { code: country.code },
      update: country,
      create: country,
    });
  }

  // Create sample users
  await prisma.user.createMany({
    data: [
      {
        anonymousId: 'user_001',
        handle: 'Observer',
        level: 1,
      },
      {
        anonymousId: 'user_002',
        handle: 'Analyst',
        level: 2,
      },
      {
        anonymousId: 'user_003',
        handle: 'RegionalExpert',
        level: 3,
      },
    ],
    skipDuplicates: true,
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });