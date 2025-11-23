const express = require('express');
const router = express.Router();
const banDocController = require('../controllers/banDocController');
const Validation = require('../middlewares/validation');

router.get('/', banDocController.getAll);
router.get('/statistics', banDocController.getStatistics);
router.get('/:id', banDocController.getById);
router.post('/', Validation.banDoc, banDocController.create);
router.put('/:id', banDocController.update);
router.delete('/:id', banDocController.delete);

module.exports = router;