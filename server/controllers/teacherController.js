const service = require('../services/teacherService');
const studentService = require('../services/studentService');

const getAll = async (req, res) => {
  try {
    const teachers = await service.getAllTeachers();
    res.json(teachers);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res) => {
  try {
    const teacher = await service.getTeacherById(req.params.id);
    if (!teacher) return res.status(404).json({ error: 'לא נמצא/ה מורה במערכת' });
    res.json(teacher);
  } catch (err) {
    next(err);
  }
};

const add = async (req, res) => {
  try {
    const { firstName, lastName, id, className } = req.body;

    const existingClass = await service.getTeacherByClass(className);
    if (existingClass)
      return res.status(409).json({ error: `לכיתה ${className} כבר יש מורה משוייך` });

    const existingTeacher = await service.getTeacherById(id);
    if (existingTeacher)
      return res.status(409).json({ error: 'תעודת זהות זו כבר רשומה במערכת. יש להשתמש בת"ז שונה או לפנות למנהל המערכת.' });

    await service.addTeacher(firstName, lastName, id, className);
    res.status(201).json({ message: 'המורה נוסף בהצלחה' });
  } catch (err) {
    next(err);
  }
};

const getStudentsByClass = async (req, res) => {
  try {
    const teacher = await service.getTeacherById(req.params.id);
    if (!teacher) return res.status(404).json({ error: 'לא נמצא/ה מורה במערכת' });
    const students = await studentService.getStudentsByClass(teacher.Class);
    res.json(students);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, add, getStudentsByClass };