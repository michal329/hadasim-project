const repo = require('../repositories/studentRepository');

const getAllStudents = () => repo.getAllStudents();
const getStudentById = (id) => repo.getStudentById(id);
const getStudentsByClass = (className) => repo.getStudentsByClass(className);
const addStudent = (firstName, lastName, id, className) =>
  repo.addStudent(firstName, lastName, id, className);

module.exports = { getAllStudents, getStudentById, getStudentsByClass, addStudent };