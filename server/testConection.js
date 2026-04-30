require('dotenv').config();
const { getPool } = require('./db/db');

const test = async () => {
  try {
    const pool = await getPool();
    console.log('✅ Connected to SQL Server successfully!');
    pool.close();
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
  }
};

test();
