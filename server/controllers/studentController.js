const service = require('../services/studentService');

const getAll = async (req, res) => {
  try {
    const students = await service.getAllStudents();
    res.json(students);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res) => {
  try {
    const student = await service.getStudentById(req.params.id);
    if (!student) return res.status(404).json({ error: 'לא נמצא/ה תלמיד/ה במערכת' });
    res.json(student);
  } catch (err) {
    next(err);
  }
};

const getByClass = async (req, res) => {
  try {
    const students = await service.getStudentsByClass(req.params.className);
    res.json(students);
  } catch (err) {
    next(err);
  }
};

const add = async (req, res) => {
  try {
    const { firstName, lastName, id, className } = req.body;

    const existing = await service.getStudentById(id);
    if (existing)
      return res.status(409).json({ error: 'תעודת זהות זו כבר רשומה במערכת. יש להשתמש בת"ז שונה או לפנות למנהל המערכת.' });

    await service.addStudent(firstName, lastName, id, className);
    res.status(201).json({ message: 'התלמיד נוסף בהצלחה' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, getByClass, add };