const express = require('express');
const router = express.Router();
const authMiddleware = require('../utils/authmiddleware');
const authController = require('../controllers/auths.controller');
const imageUpload = require('../utils/imageUpload');

router.get('/user', authMiddleware, authController.getUser);
router.post('/login', authController.login);
router.delete('/logout', authController.logout);
router.post('/register', imageUpload.single('avatar'), authController.register);


module.exports = router;