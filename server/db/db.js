const sql = require('mssql');
require('dotenv').config();
const dbServerRaw = process.env.DB_SERVER || '127.0.0.1';
let server = dbServerRaw;
let instanceName;
if (dbServerRaw.includes('\\')) {
  const parts = dbServerRaw.split('\\');
  server = parts[0];
  instanceName = parts[1];
}
const dbPort = process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 1433;

const config = {
  server,
  port: dbPort,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    trustServerCertificate: true,
    encrypt: false,
  ...(instanceName ? { instanceName } : {})
  }
};

let pool;

const getPool = async () => {
  if (!pool) {
    pool = await sql.connect(config);
  }
  return pool;
};

module.exports = { getPool, sql };