const pool = require('../config/database');

// Create match (Admin only)
const createMatch = async (req, res) => {
  try {
    const { matchday_id, team_home, team_away, match_date } = req.body;

    if (!matchday_id || !team_home || !team_away) {
      return res.status(400).json({ error: 'Matchday ID, home team, and away team are required' });
    }

    // Check if matchday exists
    const matchdayCheck = await pool.query('SELECT * FROM matchdays WHERE id = $1', [matchday_id]);
    if (matchdayCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Matchday not found' });
    }

    const result = await pool.query(
      'INSERT INTO matches (matchday_id, team_home, team_away, match_date) VALUES ($1, $2, $3, $4) RETURNING *',
      [matchday_id, team_home, team_away, match_date]
    );

    res.status(201).json({
      message: 'Match created successfully',
      match: result.rows[0]
    });
  } catch (error) {
    console.error('Create match error:', error);
    res.status(500).json({ error: 'Server error creating match' });
  }
};

// Get all matches for a matchday
const getMatchesByMatchday = async (req, res) => {
  try {
    const { matchday_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM matches WHERE matchday_id = $1 ORDER BY match_date ASC',
      [matchday_id]
    );

    res.json({ matches: result.rows });
  } catch (error) {
    console.error('Get matches error:', error);
    res.status(500).json({ error: 'Server error fetching matches' });
  }
};

// Update match result (Admin only)
const updateMatchResult = async (req, res) => {
  try {
    const { id } = req.params;
    const { result_home, result_away } = req.body;

    if (result_home === undefined || result_away === undefined) {
      return res.status(400).json({ error: 'Both home and away results are required' });
    }

    // Update match
    const result = await pool.query(
      'UPDATE matches SET result_home = $1, result_away = $2, is_finished = true WHERE id = $3 RETURNING *',
      [result_home, result_away, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Match not found' });
    }

    // Now calculate points for all predictions for this match
    await calculatePoints(id, result_home, result_away);

    res.json({
      message: 'Match result updated and points calculated',
      match: result.rows[0]
    });
  } catch (error) {
    console.error('Update match result error:', error);
    res.status(500).json({ error: 'Server error updating match result' });
  }
};

// Helper function to calculate points
async function calculatePoints(match_id, actual_home, actual_away) {
  try {
    // Get all predictions for this match
    const predictions = await pool.query(
      'SELECT * FROM predictions WHERE match_id = $1',
      [match_id]
    );

    for (const prediction of predictions.rows) {
      let points = 0;

      // Exact score match = 1 point
      if (prediction.predicted_home === actual_home && prediction.predicted_away === actual_away) {
        points = 1;
      }

      // Update prediction with points earned
      await pool.query(
        'UPDATE predictions SET points_earned = $1 WHERE id = $2',
        [points, prediction.id]
      );

      // Update user's total points in league_users
      // First, get the matchday and league
      const matchInfo = await pool.query(
        `SELECT m.matchday_id, md.league_id 
         FROM matches m 
         JOIN matchdays md ON m.matchday_id = md.id 
         WHERE m.id = $1`,
        [match_id]
      );

      if (matchInfo.rows.length > 0) {
        const league_id = matchInfo.rows[0].league_id;

        // Recalculate total points for this user in this league
        const totalPoints = await pool.query(
          `SELECT COALESCE(SUM(p.points_earned), 0) as total 
           FROM predictions p 
           JOIN matches m ON p.match_id = m.id 
           JOIN matchdays md ON m.matchday_id = md.id 
           WHERE md.league_id = $1 AND p.user_id = $2`,
          [league_id, prediction.user_id]
        );

        await pool.query(
          'UPDATE league_users SET points = $1 WHERE league_id = $2 AND user_id = $3',
          [totalPoints.rows[0].total, league_id, prediction.user_id]
        );
      }
    }
  } catch (error) {
    console.error('Calculate points error:', error);
  }
}

module.exports = {
  createMatch,
  getMatchesByMatchday,
  updateMatchResult
};