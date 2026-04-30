const express = require('express');
const router = express.Router();
const controller = require('../controllers/teacherController');
const validateId = require('../middleware/validateUserBody');

router.get('/', controller.getAll);
router.get('/:id/students', controller.getStudentsByClass);
router.get('/:id', controller.getById);
router.post('/', validateId, controller.add);

module.exports = router;