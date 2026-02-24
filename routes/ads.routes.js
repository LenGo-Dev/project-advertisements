const express = require('express');
const router = express.Router();

const adController = require('../controllers/ads.controller');

router.get('/api/ads', adController.getAll);
router.get('/api/ads/:id', adController.getById);
// router.get('/api/ads/search/:searchPhrase', AdController.searchId);
router.post('/api/ads/', adController.create);
router.put('/api/ads/:id', adController.update);
router.delete('/api/ads/:id', adController.delete);

module.exports = router;