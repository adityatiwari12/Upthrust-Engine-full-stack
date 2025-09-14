const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// Path to the SQLite database file
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');
const sqlPath = path.join(__dirname, '..', 'prisma', 'init.sql');

// Check if the database file already exists
if (fs.existsSync(dbPath)) {
  console.log('ℹ️  Database file already exists. Deleting it...');
  fs.unlinkSync(dbPath);
}

// Create a new database connection
console.log('🔌 Connecting to SQLite database...');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Error connecting to SQLite database:', err.message);
    process.exit(1);
  }
  
  console.log('✅ Connected to SQLite database');
  
  // Read the SQL file
  const sql = fs.readFileSync(sqlPath, 'utf8');
  
  // Execute the SQL script
  console.log('🚀 Executing SQL script...');
  db.exec(sql, (err) => {
    if (err) {
      console.error('❌ Error executing SQL script:', err.message);
      process.exit(1);
    }
    
    console.log('✅ Database schema created successfully!');
    
    // Close the database connection
    db.close((err) => {
      if (err) {
        console.error('❌ Error closing database connection:', err.message);
        process.exit(1);
      }
      console.log('🔌 Disconnected from SQLite database');
      
      // Now let's insert some test data
      insertTestData();
    });
  });
});

async function insertTestData() {
  console.log('\n🌱 Inserting test data...');
  
  // We'll use better-sqlite3 for easier data insertion
  const Database = require('better-sqlite3');
  const db = new Database(path.join(__dirname, '..', 'prisma', 'dev.db'));
  
  try {
    // Begin a transaction
    const insert = db.prepare(`
      INSERT INTO User (id, email, name, plan, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))
    `);
    
    // Insert a test user
    const userId = 'test-user-123';
    insert.run(
      userId,
      'test@example.com',
      'Test User',
      'free'
    );
    
    console.log('👤 Inserted test user');
    
    // Insert test campaigns
    const insertCampaign = db.prepare(`
      INSERT INTO Campaign (
        id, name, platform, spend, clicks, conversions, roi, status, userId,
        createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
    `);
    
    const campaigns = [
      {
        id: 'campaign-1',
        name: 'Summer Sale',
        platform: 'Facebook',
        spend: 1000,
        clicks: 500,
        conversions: 50,
        roi: 2.5,
        status: 'running',
      },
      {
        id: 'campaign-2',
        name: 'New Product Launch',
        platform: 'Instagram',
        spend: 2000,
        clicks: 300,
        conversions: 15,
        roi: 0.5,
        status: 'running',
      },
    ];
    
    for (const campaign of campaigns) {
      insertCampaign.run(
        campaign.id,
        campaign.name,
        campaign.platform,
        campaign.spend,
        campaign.clicks,
        campaign.conversions,
        campaign.roi,
        campaign.status,
        userId
      );
      console.log(`📢 Inserted campaign: ${campaign.name}`);
    }
    
    // Insert test content posts
    const insertPost = db.prepare(`
      INSERT INTO ContentPost (
        id, title, platform, text, score, recommendedTime, userId,
        createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
    `);
    
    const platforms = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn'];
    for (let i = 0; i < 5; i++) {
      const platform = platforms[Math.floor(Math.random() * platforms.length)];
      insertPost.run(
        `post-${i + 1}`,
        `Post ${i + 1}`,
        platform,
        `This is a sample post about our ${platform} campaign.`,
        (Math.random() * 9 + 1).toFixed(1),
        `${Math.floor(Math.random() * 12) + 1}:00 ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
        userId
      );
      console.log(`📝 Inserted content post ${i + 1}`);
    }
    
    // Insert test mentions
    const insertMention = db.prepare(`
      INSERT INTO Mention (
        id, source, text, sentiment, severity, userId,
        createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
    `);
    
    const sources = ['Twitter', 'Facebook', 'Instagram', 'Review Site', 'News Article'];
    const sentiments = ['positive', 'neutral', 'negative'];
    const severities = ['low', 'medium', 'high'];
    
    for (let i = 0; i < 10; i++) {
      const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
      insertMention.run(
        `mention-${i + 1}`,
        sources[Math.floor(Math.random() * sources.length)],
        `This is a ${sentiment} mention about our product.`,
        sentiment,
        sentiment === 'negative' 
          ? severities[Math.floor(Math.random() * severities.length)]
          : 'low',
        userId
      );
      console.log(`💬 Inserted ${sentiment} mention ${i + 1}`);
    }
    
    console.log('\n🎉 Database initialization completed successfully!');
    console.log('   You can now start the application with: npm run dev');
    
  } catch (error) {
    console.error('❌ Error inserting test data:', error);
    process.exit(1);
  } finally {
    // Close the database connection
    db.close();
  }
}
