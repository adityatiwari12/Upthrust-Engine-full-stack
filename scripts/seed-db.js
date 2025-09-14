const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  console.log('Starting database seeding...');
  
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
    const createdCampaign = await prisma.campaign.create({
      data: campaign,
    });
    console.log('Created campaign:', createdCampaign);
  }
  
  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
