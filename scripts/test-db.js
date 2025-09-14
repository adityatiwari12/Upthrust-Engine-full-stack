const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    // Test the database connection
    await prisma.$connect();
    console.log('Successfully connected to the database');
    
    // List all tables (SQLite specific)
    const tables = await prisma.$queryRaw`SELECT name FROM sqlite_master WHERE type='table'`;
    console.log('Tables in the database:', tables);
    
    // Try to query the User table
    const users = await prisma.user.findMany();
    console.log('Users in the database:', users);
    
  } catch (error) {
    console.error('Database connection error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
