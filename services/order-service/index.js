require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const ordersRouter = require('./routes/orders');
const transactionsRouter = require('./routes/transactions');

const app = express();
app.use(bodyParser.json());
// Simple CORS headers so dashboards served from another origin can call this service
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/orders', ordersRouter);
app.use('/orders', transactionsRouter);

if (require.main === module) {
  const port = process.env.PORT || 3001;
  app.listen(port, () => console.log(`Order service listening on ${port}`));
}

module.exports = app;
