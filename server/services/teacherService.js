const repo = require('../repositories/teacherRepository');

const getAllTeachers = () => repo.getAllTeachers();
const getTeacherById = (id) => repo.getTeacherById(id);
const getTeacherByClass = (className) => repo.getTeacherByClass(className);
const addTeacher = (firstName, lastName, id, className) =>
  repo.addTeacher(firstName, lastName, id, className);

module.exports = { getAllTeachers, getTeacherById, getTeacherByClass, addTeacher };