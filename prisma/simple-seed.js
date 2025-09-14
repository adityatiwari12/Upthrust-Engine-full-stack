const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Create a test user
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      name: 'Test User',
      plan: 'free',
    },
  });

  console.log('Created test user:', user);

  // Create sample campaigns
  const campaigns = [
    {
      name: 'Summer Sale',
      platform: 'Facebook',
      spend: 1000,
      clicks: 500,
      conversions: 50,
      roi: 2.5,
      status: 'running',
      userId: user.id,
    },
    {
      name: 'New Product Launch',
      platform: 'Instagram',
      spend: 2000,
      clicks: 300,
      conversions: 15,
      roi: 0.5,
      status: 'running',
      userId: user.id,
    },
  ];

  for (const campaign of campaigns) {
    await prisma.campaign.create({ data: campaign });
  }

  console.log('Created sample campaigns');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
