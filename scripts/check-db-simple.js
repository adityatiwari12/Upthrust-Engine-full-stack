const { PrismaClient } = require('@prisma/client');

// Create a new Prisma client instance
const prisma = new PrismaClient({
  log: ['query', 'error', 'warn'],
});

async function main() {
  try {
    console.log('🔍 Checking database connection...');
    
    // Test the connection by querying the database version
    const result = await prisma.$queryRaw`SELECT sqlite_version() as version`;
    console.log('✅ Database connection successful!');
    console.log('📊 SQLite version:', result[0].version);
    
    // List all tables in the database
    console.log('\n📋 Database tables:');
    const tables = await prisma.$queryRaw`
      SELECT name 
      FROM sqlite_master 
      WHERE type='table' 
      AND name NOT LIKE 'sqlite_%' 
      AND name NOT LIKE '_prisma%'`;
    
    if (tables.length === 0) {
      console.log('No user tables found in the database.');
    } else {
      console.table(tables);
      
      // For each table, count the number of rows
      console.log('\n📊 Table row counts:');
      for (const table of tables) {
        try {
          const countResult = await prisma.$queryRawUnsafe(
            `SELECT COUNT(*) as count FROM \`${table.name}\``
          );
          console.log(`- ${table.name}: ${countResult[0].count} rows`);
        } catch (err) {
          console.error(`Error counting rows in ${table.name}:`, err.message);
        }
      }
    }
    
  } catch (error) {
    console.error('❌ Error connecting to the database:');
    console.error(error);
    
    // Check if the database file exists
    const fs = require('fs');
    const path = require('path');
    const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');
    
    console.log('\n🔍 Checking if database file exists at:', dbPath);
    if (fs.existsSync(dbPath)) {
      console.log('✅ Database file exists');
      console.log('File size:', fs.statSync(dbPath).size, 'bytes');
    } else {
      console.log('❌ Database file does not exist');
    }
    
  } finally {
    await prisma.$disconnect();
  }
}

// Run the main function
main()
  .catch((e) => {
    console.error('Unhandled error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
