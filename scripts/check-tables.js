const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkTables() {
  try {
    console.log('🔍 Checking database tables...');
    
    // List all tables in the database
    const tables = await prisma.$queryRaw`
      SELECT name 
      FROM sqlite_master 
      WHERE type='table' 
      AND name NOT LIKE 'sqlite_%' 
      AND name NOT LIKE '_prisma%'`;
    
    console.log('\n📋 Found tables:');
    console.table(tables);
    
    if (tables.length === 0) {
      console.log('\n❌ No user tables found in the database.');
      return;
    }
    
    // For each table, show the schema and count rows
    for (const table of tables) {
      console.log(`\n📊 Table: ${table.name}`);
      
      try {
        // Show table schema
        const schema = await prisma.$queryRawUnsafe(
          `PRAGMA table_info(\`${table.name}\`)`
        );
        console.log('Schema:', schema);
        
        // Count rows
        const count = await prisma.$queryRawUnsafe(
          `SELECT COUNT(*) as count FROM \`${table.name}\``
        );
        console.log(`Row count: ${count[0].count}`);
        
        // Show first few rows if any
        if (count[0].count > 0) {
          const rows = await prisma.$queryRawUnsafe(
            `SELECT * FROM \`${table.name}\` LIMIT 3`
          );
          console.log('Sample rows:', JSON.stringify(rows, null, 2));
        }
      } catch (err) {
        console.error(`Error querying table ${table.name}:`, err.message);
      }
    }
    
  } catch (error) {
    console.error('❌ Error checking database:');
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

checkTables();
