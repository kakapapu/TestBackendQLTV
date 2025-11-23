const express = require('express');
const router = express.Router();
const theLoaiController = require('../controllers/theLoaiController');
const Validation = require('../middlewares/validation');

router.get('/', theLoaiController.getAll);
router.get('/search', theLoaiController.search);
router.get('/:id', theLoaiController.getById);
router.post('/', Validation.theLoai, theLoaiController.create);
router.put('/:id', Validation.theLoai, theLoaiController.update);
router.delete('/:id', theLoaiController.delete);

module.exports = router;