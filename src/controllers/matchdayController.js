const pool = require('../config/database');

// Create matchday (Admin only)
const createMatchday = async (req, res) => {
  try {
    const { league_id, matchday_number, name } = req.body;

    if (!league_id || !matchday_number) {
      return res.status(400).json({ error: 'League ID and matchday number are required' });
    }

    // Check if league exists
    const leagueCheck = await pool.query('SELECT * FROM leagues WHERE id = $1', [league_id]);
    if (leagueCheck.rows.length === 0) {
      return res.status(404).json({ error: 'League not found' });
    }

    const result = await pool.query(
      'INSERT INTO matchdays (league_id, matchday_number, name) VALUES ($1, $2, $3) RETURNING *',
      [league_id, matchday_number, name]
    );

    res.status(201).json({
      message: 'Matchday created successfully',
      matchday: result.rows[0]
    });
  } catch (error) {
    if (error.code === '23505') { // Unique constraint violation
      return res.status(400).json({ error: 'Matchday number already exists for this league' });
    }
    console.error('Create matchday error:', error);
    res.status(500).json({ error: 'Server error creating matchday' });
  }
};

// Get all matchdays for a league
const getMatchdaysByLeague = async (req, res) => {
  try {
    const { league_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM matchdays WHERE league_id = $1 ORDER BY matchday_number ASC',
      [league_id]
    );

    res.json({ matchdays: result.rows });
  } catch (error) {
    console.error('Get matchdays error:', error);
    res.status(500).json({ error: 'Server error fetching matchdays' });
  }
};

// Get single matchday by ID
const getMatchdayById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('SELECT * FROM matchdays WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Matchday not found' });
    }

    res.json({ matchday: result.rows[0] });
  } catch (error) {
    console.error('Get matchday error:', error);
    res.status(500).json({ error: 'Server error fetching matchday' });
  }
};

module.exports = {
  createMatchday,
  getMatchdaysByLeague,
  getMatchdayById
};