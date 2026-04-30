const { getPool, sql } = require('../db/db');

const upsertLocation = async (nationalId, latitude, longitude, recordedAt) => {
  const pool = await getPool();

  const exists = await pool.request()
    .input('nationalId', sql.Char(9), nationalId)
    .query('SELECT id FROM Locations WHERE national_id = @nationalId');

  if (exists.recordset.length > 0) {
    await pool.request()
      .input('nationalId', sql.Char(9), nationalId)
      .input('latitude', sql.Decimal(10, 7), latitude)
      .input('longitude', sql.Decimal(10, 7), longitude)
      .input('recordedAt', sql.DateTime2, recordedAt)
      .query(`UPDATE Locations 
              SET latitude = @latitude, longitude = @longitude, recorded_at = @recordedAt
              WHERE national_id = @nationalId`);
  } else {
    await pool.request()
      .input('nationalId', sql.Char(9), nationalId)
      .input('latitude', sql.Decimal(10, 7), latitude)
      .input('longitude', sql.Decimal(10, 7), longitude)
      .input('recordedAt', sql.DateTime2, recordedAt)
      .query(`INSERT INTO Locations (national_id, latitude, longitude, recorded_at)
              VALUES (@nationalId, @latitude, @longitude, @recordedAt)`);
  }
};

const getAllStudentLocations = async () => {
  const pool = await getPool();
  const result = await pool.request().query(`
    SELECT 
      l.national_id AS student_id,
      l.latitude,
      l.longitude,
      l.recorded_at,
      u.first_name AS FirstName,
      u.last_name  AS LastName,
      u.class      AS Class
    FROM Locations l
    INNER JOIN Users u ON l.national_id = u.national_id
    WHERE u.role = 'student'
  `);
  return result.recordset;
};

const getLatestLocationByUser = async (nationalId) => {
  const pool = await getPool();
  const result = await pool.request()
    .input('nationalId', sql.Char(9), nationalId)
    .query('SELECT national_id, latitude, longitude, recorded_at FROM Locations WHERE national_id = @nationalId');
  return result.recordset[0];
};

module.exports = { upsertLocation, getAllStudentLocations, getLatestLocationByUser };