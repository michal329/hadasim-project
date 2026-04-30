const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');
const validateId = require('../middleware/validateUserBody');

router.get('/', controller.getAll);
router.get('/class/:className', controller.getByClass);
router.get('/:id', controller.getById);
router.post('/', validateId, controller.add);

module.exports = router;