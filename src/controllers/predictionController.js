const pool = require('../config/database');

// Create or update prediction
const createPrediction = async (req, res) => {
  try {
    const { match_id, predicted_home, predicted_away } = req.body;
    const user_id = req.user.id;

    if (!match_id || predicted_home === undefined || predicted_away === undefined) {
      return res.status(400).json({ error: 'Match ID and both predictions are required' });
    }

    // Check if match exists and is not finished
    const matchCheck = await pool.query('SELECT * FROM matches WHERE id = $1', [match_id]);
    if (matchCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Match not found' });
    }

    if (matchCheck.rows[0].is_finished) {
      return res.status(400).json({ error: 'Cannot predict on finished match' });
    }

    // Check if prediction already exists
    const existingPrediction = await pool.query(
      'SELECT * FROM predictions WHERE match_id = $1 AND user_id = $2',
      [match_id, user_id]
    );

    let result;
    if (existingPrediction.rows.length > 0) {
      // Update existing prediction
      result = await pool.query(
        'UPDATE predictions SET predicted_home = $1, predicted_away = $2, updated_at = CURRENT_TIMESTAMP WHERE match_id = $3 AND user_id = $4 RETURNING *',
        [predicted_home, predicted_away, match_id, user_id]
      );
      res.json({
        message: 'Prediction updated successfully',
        prediction: result.rows[0]
      });
    } else {
      // Create new prediction
      result = await pool.query(
        'INSERT INTO predictions (match_id, user_id, predicted_home, predicted_away) VALUES ($1, $2, $3, $4) RETURNING *',
        [match_id, user_id, predicted_home, predicted_away]
      );
      res.status(201).json({
        message: 'Prediction created successfully',
        prediction: result.rows[0]
      });
    }
  } catch (error) {
    console.error('Create prediction error:', error);
    res.status(500).json({ error: 'Server error creating prediction' });
  }
};

// Get user's predictions for a matchday
const getPredictionsByMatchday = async (req, res) => {
  try {
    const { matchday_id } = req.params;
    const user_id = req.user.id;

    const result = await pool.query(
      `SELECT p.*, m.team_home, m.team_away, m.match_date, m.is_finished, m.result_home, m.result_away
       FROM predictions p
       JOIN matches m ON p.match_id = m.id
       WHERE m.matchday_id = $1 AND p.user_id = $2
       ORDER BY m.match_date ASC`,
      [matchday_id, user_id]
    );

    res.json({ predictions: result.rows });
  } catch (error) {
    console.error('Get predictions error:', error);
    res.status(500).json({ error: 'Server error fetching predictions' });
  }
};

// Get all predictions for a match (Admin only - to see everyone's predictions)
const getPredictionsByMatch = async (req, res) => {
  try {
    const { match_id } = req.params;

    const result = await pool.query(
      `SELECT p.*, u.username
       FROM predictions p
       JOIN users u ON p.user_id = u.id
       WHERE p.match_id = $1
       ORDER BY p.created_at ASC`,
      [match_id]
    );

    res.json({ predictions: result.rows });
  } catch (error) {
    console.error('Get match predictions error:', error);
    res.status(500).json({ error: 'Server error fetching match predictions' });
  }
};

module.exports = {
  createPrediction,
  getPredictionsByMatchday,
  getPredictionsByMatch
};