const express = require('express');
const router = express.Router();
const { authenticateToken, isAdmin } = require('../middleware/auth');
const {
  createPrediction,
  getPredictionsByMatchday,
  getPredictionsByMatch
} = require('../controllers/predictionController');

// POST /api/predictions - Create or update prediction (authenticated users)
router.post('/', authenticateToken, createPrediction);

// GET /api/predictions/matchday/:matchday_id - Get user's predictions for a matchday
router.get('/matchday/:matchday_id', authenticateToken, getPredictionsByMatchday);

// GET /api/predictions/match/:match_id - Get all predictions for a match (admin only)
router.get('/match/:match_id', authenticateToken, isAdmin, getPredictionsByMatch);

module.exports = router;