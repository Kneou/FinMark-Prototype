const express = require('express');
const router = express.Router();
const { getPool } = require('../db');
const fs = require('fs');
const path = require('path');

// Process a transaction for an order
router.post('/:id/transactions', async (req, res) => {
  const orderId = req.params.id;
  const { amount, method } = req.body;

  if (amount == null) return res.status(400).json({ success: false, message: 'amount is required' });

  const pool = getPool();
  const eventsDir = process.env.EVENTS_DIR || path.join(__dirname, '..', 'events');
  try {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      // Verify order exists
      const [orderRows] = await conn.query('SELECT * FROM orders WHERE order_id = ? FOR UPDATE', [orderId]);
      if (orderRows.length === 0) {
        await conn.rollback();
        conn.release();
        return res.status(404).json({ success: false, message: 'Order not found' });
      }

      // Insert transaction
      const [txResult] = await conn.query('INSERT INTO transactions (order_id, amount, method, status, processed_at) VALUES (?, ?, ?, ?, ?)', [orderId, amount, method || 'card', 'processed', new Date()]);

      // Update order status to completed
      await conn.query('UPDATE orders SET status = ? WHERE order_id = ?', ['completed', orderId]);

      await conn.commit();
      conn.release();

      // Write event stub
      try {
        if (!fs.existsSync(eventsDir)) fs.mkdirSync(eventsDir, { recursive: true });
        const event = { type: 'transaction_processed', order_id: Number(orderId), transaction_id: txResult.insertId, amount, method: method || 'card', timestamp: new Date().toISOString() };
        const filename = path.join(eventsDir, `${Date.now()}_tx_${txResult.insertId}.json`);
        fs.writeFileSync(filename, JSON.stringify(event, null, 2));
      } catch (e) {
        // non-fatal
        console.warn('Failed to write event stub', e.message);
      }

      res.status(201).json({ success: true, transaction_id: txResult.insertId });
    } catch (err) {
      await conn.rollback();
      conn.release();
      res.status(500).json({ success: false, error: err.message });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
