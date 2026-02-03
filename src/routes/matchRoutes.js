const express = require('express');
const router = express.Router();
const { authenticateToken, isAdmin } = require('../middleware/auth');
const {
  createMatch,
  getMatchesByMatchday,
  updateMatchResult
} = require('../controllers/matchController');

// GET /api/matches/matchday/:matchday_id - Get all matches for a matchday
router.get('/matchday/:matchday_id', authenticateToken, getMatchesByMatchday);

// POST /api/matches - Create match (admin only)
router.post('/', authenticateToken, isAdmin, createMatch);

// PUT /api/matches/:id/result - Update match result (admin only)
router.put('/:id/result', authenticateToken, isAdmin, updateMatchResult);

module.exports = router;