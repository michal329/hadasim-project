const { getPool, sql } = require('../db/db');

const getAllStudents = async () => {
  const pool = await getPool();
  const result = await pool.request()
    .query("SELECT national_id AS ID, first_name AS FirstName, last_name AS LastName, class AS Class FROM Users WHERE role = 'student'");
  return result.recordset;
};

const getStudentById = async (nationalId) => {
  const pool = await getPool();
  const result = await pool.request()
    .input('nationalId', sql.Char, nationalId)
    .query("SELECT national_id AS ID, first_name AS FirstName, last_name AS LastName, class AS Class FROM Users WHERE national_id = @nationalId AND role = 'student'");
  return result.recordset[0];
};

const getStudentsByClass = async (className) => {
  const pool = await getPool();
  const result = await pool.request()
    .input('class', sql.NVarChar, className)
    .query("SELECT national_id AS ID, first_name AS FirstName, last_name AS LastName, class AS Class FROM Users WHERE class = @class AND role = 'student'");
  return result.recordset;
};

const addStudent = async (firstName, lastName, nationalId, className) => {
  const pool = await getPool();
  await pool.request()
    .input('firstName', sql.NVarChar, firstName)
    .input('lastName', sql.NVarChar, lastName)
    .input('nationalId', sql.Char, nationalId)
    .input('class', sql.NVarChar, className)
    .query(`INSERT INTO Users (national_id, first_name, last_name, class, role)
            VALUES (@nationalId, @firstName, @lastName, @class, 'student')`);
};

module.exports = { getAllStudents, getStudentById, getStudentsByClass, addStudent };