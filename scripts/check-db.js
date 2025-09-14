const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Path to the SQLite database file
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');

// Create a new database connection
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error('Error connecting to the database:', err.message);
  } else {
    console.log('Successfully connected to the SQLite database');
    
    // List all tables in the database
    db.all("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_prisma%';", [], (err, tables) => {
      if (err) {
        console.error('Error listing tables:', err.message);
      } else {
        console.log('Tables in the database:');
        console.table(tables);
        
        // For each table, count the number of rows
        tables.forEach(table => {
          const tableName = table.name;
          db.get(`SELECT COUNT(*) as count FROM ${tableName}`, [], (err, result) => {
            if (err) {
              console.error(`Error counting rows in ${tableName}:`, err.message);
            } else {
              console.log(`Table ${tableName} has ${result.count} rows`);
            }
          });
        });
      }
    });
  }
});

// Close the database connection when the script exits
process.on('exit', () => {
  db.close();
  console.log('Database connection closed');
});
