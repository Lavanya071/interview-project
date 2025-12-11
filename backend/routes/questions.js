import express from 'express';
import pool from '../db.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// GET all questions
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM questions ORDER BY votes DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST add question (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, category, difficulty } = req.body;
    if (!title || !description) return res.status(400).json({ msg: 'Missing fields' });

    const [result] = await pool.query(
      'INSERT INTO questions (title, description, category, difficulty, created_by) VALUES (?,?,?,?,?)',
      [title, description, category || 'General', difficulty || 'Medium', req.user.id]
    );
    res.json({ msg: 'Question added', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET question by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM questions WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ msg: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

export default router;
