const express = require('express');
const router = express.Router();
const authMiddleware = require('../utils/authmiddleware');
const imageUpload = require('../utils/imageUpload');
const adController = require('../controllers/ads.controller');

router.get('/', adController.getAll);
router.get('/:id', adController.getById);
router.get('/search/:phrase', adController.search);
router.post('/', imageUpload.single('image'), authMiddleware, adController.create);
router.put('/:id', imageUpload.single('image'), authMiddleware, adController.update);
router.delete('/:id', authMiddleware, adController.delete);

module.exports = router;