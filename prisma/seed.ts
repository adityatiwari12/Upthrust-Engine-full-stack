import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: `file:${path.join(__dirname, 'dev.db')}`
    }
  }
});

async function main() {
  // Create a test user
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'Test User',
      plan: 'free',
    },
  });

  console.log('Created test user:', user);

  // Create campaigns with varying ROIs
  const campaigns = [
    {
      name: 'Summer Sale',
      platform: 'Facebook',
      spend: 1000,
      clicks: 500,
      conversions: 50,
      roi: 2.5, // Good ROI
      status: 'running',
      userId: user.id,
    },
    {
      name: 'New Product Launch',
      platform: 'Instagram',
      spend: 2000,
      clicks: 300,
      conversions: 15,
      roi: 0.5, // Bad ROI
      status: 'running',
      userId: user.id,
    },
    {
      name: 'Holiday Special',
      platform: 'Google Ads',
      spend: 1500,
      clicks: 1000,
      conversions: 75,
      roi: 1.8, // Good ROI
      status: 'paused',
      userId: user.id,
    },
  ];

  for (const campaign of campaigns) {
    await prisma.campaign.create({
      data: campaign,
    });
  }

  console.log('Created sample campaigns');

  // Create content posts
  const platforms = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn'];
  const contentPosts = Array(5).fill(null).map(() => ({
    title: faker.lorem.words(3),
    platform: faker.helpers.arrayElement(platforms),
    text: faker.lorem.paragraph(),
    score: faker.number.float({ min: 1, max: 10, fractionDigits: 1 }),
    recommendedTime: `${faker.number.int({ min: 1, max: 12 })}:00 ${faker.helpers.arrayElement(['AM', 'PM'])}`,
    userId: user.id,
  }));

  for (const post of contentPosts) {
    await prisma.contentPost.create({
      data: post,
    });
  }

  console.log('Created sample content posts');

  // Create mentions with different sentiments
  const sentiments = ['positive', 'neutral', 'negative'];
  const sources = ['Twitter', 'Facebook', 'Instagram', 'Review Site', 'News Article'];
  const severities = ['low', 'medium', 'high'];

  const mentions = Array(10).fill(null).map(() => {
    const sentiment = faker.helpers.arrayElement(sentiments);
    return {
      source: faker.helpers.arrayElement(sources),
      text: faker.lorem.paragraph(),
      sentiment,
      severity: sentiment === 'negative' 
        ? faker.helpers.arrayElement(severities)
        : 'low',
      userId: user.id,
    };
  });

  for (const mention of mentions) {
    await prisma.mention.create({
      data: mention,
    });
  }

  console.log('Created sample mentions');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
