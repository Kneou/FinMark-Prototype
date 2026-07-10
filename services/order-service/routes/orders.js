const express = require('express');
const router = express.Router();
const { getPool } = require('../db');

// List orders
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json({ success: true, orders: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM orders WHERE order_id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Create order
router.post('/', async (req, res) => {
  const { user_id, order_total, status } = req.body;
  if (!user_id || order_total == null) {
    return res.status(400).json({ success: false, message: 'user_id and order_total are required' });
  }

  const allowedStatuses = ['pending', 'completed'];
  const orderStatus = allowedStatuses.includes(status) ? status : 'pending';

  try {
    const pool = getPool();
    const [result] = await pool.query(
      'INSERT INTO orders (user_id, order_total, status) VALUES (?, ?, ?)',
      [user_id, order_total, orderStatus]
    );
    const orderId = result.insertId;
    const [rows] = await pool.query('SELECT * FROM orders WHERE order_id = ?', [orderId]);
    res.status(201).json({ success: true, order: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Delete order
router.delete('/:id', async (req, res) => {
  try {
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM orders WHERE order_id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
