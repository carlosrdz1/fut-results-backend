const pool = require('../config/database');

// Create a new league (Admin only)
const createLeague = async (req, res) => {
  try {
    const { name, description } = req.body;
    const created_by = req.user.id;

    if (!name) {
      return res.status(400).json({ error: 'League name is required' });
    }

    const result = await pool.query(
      'INSERT INTO leagues (name, description, created_by) VALUES ($1, $2, $3) RETURNING *',
      [name, description, created_by]
    );

    res.status(201).json({
      message: 'League created successfully',
      league: result.rows[0]
    });
  } catch (error) {
    console.error('Create league error:', error);
    res.status(500).json({ error: 'Server error creating league' });
  }
};

// Get all leagues
const getAllLeagues = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT l.*, u.username as created_by_username 
       FROM leagues l 
       LEFT JOIN users u ON l.created_by = u.id 
       WHERE l.is_active = true 
       ORDER BY l.created_at DESC`
    );

    res.json({ leagues: result.rows });
  } catch (error) {
    console.error('Get leagues error:', error);
    res.status(500).json({ error: 'Server error fetching leagues' });
  }
};

// Get single league by ID
const getLeagueById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT l.*, u.username as created_by_username 
       FROM leagues l 
       LEFT JOIN users u ON l.created_by = u.id 
       WHERE l.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'League not found' });
    }

    res.json({ league: result.rows[0] });
  } catch (error) {
    console.error('Get league error:', error);
    res.status(500).json({ error: 'Server error fetching league' });
  }
};

// Add user to league
const addUserToLeague = async (req, res) => {
  try {
    const { league_id, user_id } = req.body;

    // Check if league exists
    const leagueCheck = await pool.query('SELECT * FROM leagues WHERE id = $1', [league_id]);
    if (leagueCheck.rows.length === 0) {
      return res.status(404).json({ error: 'League not found' });
    }

    // Check if user exists
    const userCheck = await pool.query('SELECT * FROM users WHERE id = $1', [user_id]);
    if (userCheck.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if already in league
    const existingCheck = await pool.query(
      'SELECT * FROM league_users WHERE league_id = $1 AND user_id = $2',
      [league_id, user_id]
    );

    if (existingCheck.rows.length > 0) {
      return res.status(400).json({ error: 'User already in this league' });
    }

    const result = await pool.query(
      'INSERT INTO league_users (league_id, user_id) VALUES ($1, $2) RETURNING *',
      [league_id, user_id]
    );

    res.status(201).json({
      message: 'User added to league successfully',
      league_user: result.rows[0]
    });
  } catch (error) {
    console.error('Add user to league error:', error);
    res.status(500).json({ error: 'Server error adding user to league' });
  }
};

// Get leaderboard for a league
const getLeaderboard = async (req, res) => {
  try {
    const { league_id } = req.params;

    const result = await pool.query(
      `SELECT lu.*, u.username 
       FROM league_users lu 
       JOIN users u ON lu.user_id = u.id 
       WHERE lu.league_id = $1 
       ORDER BY lu.points DESC`,
      [league_id]
    );

    res.json({ leaderboard: result.rows });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Server error fetching leaderboard' });
  }
};

module.exports = {
  createLeague,
  getAllLeagues,
  getLeagueById,
  addUserToLeague,
  getLeaderboard
};