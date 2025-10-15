const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { uploadMiddleware, handleUpload } = require('../controllers/uploadController');

router.post('/', auth, uploadMiddleware, handleUpload);

module.exports = router;