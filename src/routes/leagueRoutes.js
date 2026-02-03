const express = require('express');
const router = express.Router();
const { authenticateToken, isAdmin } = require('../middleware/auth');
const {
  createLeague,
  getAllLeagues,
  getLeagueById,
  addUserToLeague,
  getLeaderboard
} = require('../controllers/leagueController');

// GET /api/leagues - Get all leagues (authenticated users)
router.get('/', authenticateToken, getAllLeagues);

// GET /api/leagues/:id - Get single league (authenticated users)
router.get('/:id', authenticateToken, getLeagueById);

// POST /api/leagues - Create league (admin only)
router.post('/', authenticateToken, isAdmin, createLeague);

// POST /api/leagues/add-user - Add user to league (admin only)
router.post('/add-user', authenticateToken, isAdmin, addUserToLeague);

// GET /api/leagues/:league_id/leaderboard - Get leaderboard
router.get('/:league_id/leaderboard', authenticateToken, getLeaderboard);

module.exports = router;