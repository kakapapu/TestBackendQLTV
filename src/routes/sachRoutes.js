const express = require('express');
const router = express.Router();
const sachController = require('../controllers/sachController');
const Validation = require('../middlewares/validation');

router.get('/', sachController.getAll);
router.get('/search', sachController.search);
router.get('/statistics', sachController.getStatistics);
router.get('/:id', sachController.getById);
router.post('/', Validation.sach, sachController.create);
router.put('/:id', sachController.update);
router.patch('/:id/toggle-status', sachController.toggleStatus);
router.delete('/:id', sachController.delete);

module.exports = router;