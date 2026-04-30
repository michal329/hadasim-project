const express = require('express');
const router = express.Router();
const controller = require('../controllers/locationController');
const validateLocationBody = require('../middleware/validateLocationBody');

router.post('/', validateLocationBody, controller.receiveLocation);
router.get('/', controller.getAllLocations);
router.get('/far/:teacherId', controller.getFarStudents);

module.exports = router;