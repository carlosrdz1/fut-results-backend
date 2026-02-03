const pool = require('../config/database');
const fs = require('fs');
const path = require('path');

async function initDatabase() {
  try {
    console.log('🔄 Initializing database...');
    
    // Read the SQL file
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Execute the SQL
    await pool.query(schema);
    
    console.log('✅ Database tables created successfully!');
    console.log('📋 Tables created:');
    console.log('   - users');
    console.log('   - leagues');
    console.log('   - league_users');
    console.log('   - matchdays');
    console.log('   - matches');
    console.log('   - predictions');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    process.exit(1);
  }
}

initDatabase();