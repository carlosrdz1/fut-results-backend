const express = require('express');
const router = express.Router();
const { authenticateToken, isAdmin } = require('../middleware/auth');
const {
  createMatchday,
  getMatchdaysByLeague,
  getMatchdayById
} = require('../controllers/matchdayController');

// GET /api/matchdays/league/:league_id - Get all matchdays for a league
router.get('/league/:league_id', authenticateToken, getMatchdaysByLeague);

// GET /api/matchdays/:id - Get single matchday
router.get('/:id', authenticateToken, getMatchdayById);

// POST /api/matchdays - Create matchday (admin only)
router.post('/', authenticateToken, isAdmin, createMatchday);

module.exports = router;