const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../controllers/courseController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', (req, res) => res.json({ message: "Course API is working!" }));
router.get('/recommendations', authMiddleware, getRecommendations);

module.exports = router;