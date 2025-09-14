const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  try {
    // Test the database connection
    await prisma.$connect();
    console.log('✅ Successfully connected to the database');
    
    // List all tables using raw query
    console.log('\n📋 Database tables:');
    const tables = await prisma.$queryRaw`SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_prisma%'`;
    console.table(tables);
    
    // For each table, count the number of rows
    console.log('\n📊 Table row counts:');
    for (const table of tables) {
      try {
        const result = await prisma.$queryRawUnsafe(`SELECT COUNT(*) as count FROM "${table.name}"`);
        console.log(`- ${table.name}: ${result[0].count} rows`);
      } catch (err) {
        console.error(`Error counting rows in ${table.name}:`, err.message);
      }
    }
    
  } catch (error) {
    console.error('❌ Error connecting to the database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
