const express = require('express');
const { submitApplication, getApplications } = require('../controllers/applicationController');
const { authMiddleware } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware);

router.post('/submit', submitApplication);
router.get('/', getApplications);

module.exports = router;
