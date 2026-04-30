const service = require('../services/locationService');

const receiveLocation = async (req, res) => {
  try {
    await service.saveLocation(req.body);
    res.status(200).json({ message: 'מיקום נשמר' });
  } catch (err) {
    next(err);
  }
};

const getAllLocations = async (req, res) => {
  try {
    const locations = await service.getAllStudentLocations();
    res.json(locations);
  } catch (err) {
    next(err);
  }
};

const getFarStudents = async (req, res) => {
  try {
    const allLocations = await service.getAllStudentLocations();
    const farStudents = await service.getFarStudents(req.params.teacherId, allLocations);
    res.json(farStudents);
  } catch (err) {
    
    if (err.message && err.message.toLowerCase().includes('teacher location not found')) {
      return res.status(404).json({ error: 'לא נמצא מיקום למורה במערכת' });
    }
    next(err);
  }
};

module.exports = { receiveLocation, getAllLocations, getFarStudents };