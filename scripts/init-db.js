const { PrismaClient } = require('@prisma/client');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Path to the SQLite database file
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');

console.log('🚀 Starting database initialization...');

// Check if the database file exists
if (fs.existsSync(dbPath)) {
  console.log('🗑️  Removing existing database file...');
  fs.unlinkSync(dbPath);
}

// Run Prisma migrations
console.log('🔄 Running database migrations...');
try {
  execSync('npx prisma migrate dev --name init', { stdio: 'inherit' });
  console.log('✅ Database migrations completed successfully!');
} catch (error) {
  console.error('❌ Error running migrations:', error);
  process.exit(1);
}

// Create a new Prisma client instance
const prisma = new PrismaClient();

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database with sample data...');
    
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
    
    console.log('👤 Created test user:', user);
    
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
      console.log(`📢 Created campaign: ${createdCampaign.name}`);
    }
    
    // Create sample content posts
    const platforms = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn'];
    
    for (let i = 0; i < 5; i++) {
      const post = await prisma.contentPost.create({
        data: {
          title: `Post ${i + 1}`,
          platform: platforms[Math.floor(Math.random() * platforms.length)],
          text: `This is a sample post ${i + 1} with some content.`,
          score: Math.random() * 10,
          recommendedTime: `${Math.floor(Math.random() * 12) + 1}:00 ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
          userId: user.id,
        },
      });
      console.log(`📝 Created content post: ${post.title}`);
    }
    
    // Create sample mentions
    const sources = ['Twitter', 'Facebook', 'Instagram', 'Review Site', 'News Article'];
    const sentiments = ['positive', 'neutral', 'negative'];
    const severities = ['low', 'medium', 'high'];
    
    for (let i = 0; i < 10; i++) {
      const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
      const mention = await prisma.mention.create({
        data: {
          source: sources[Math.floor(Math.random() * sources.length)],
          text: `This is a ${sentiment} mention about our product.`,
          sentiment,
          severity: sentiment === 'negative' 
            ? severities[Math.floor(Math.random() * severities.length)]
            : 'low',
          userId: user.id,
        },
      });
      console.log(`💬 Created ${sentiment} mention from ${mention.source}`);
    }
    
    console.log('🎉 Database seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seed function
seedDatabase();
