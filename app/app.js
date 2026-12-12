require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const { connectDB, isDBConnected } = require('./db');

const PORT = process.env.PORT || 3000;

const Item = mongoose.model(
  'Item',
  new mongoose.Schema({ name: { type: String, required: true } }, { timestamps: true })
);

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('App is running');
});

app.get('/health', (req, res) => {
  const db = isDBConnected() ? 'connected' : 'disconnected';
  res.status(db === 'connected' ? 200 : 503).json({ status: db === 'connected' ? 'ok' : 'error', db });
});

app.get('/items', async (req, res) => {
  try {
    const items = await Item.find().lean();
    res.json(items);
  } catch (err) {
    console.error('Failed to fetch items:', err.message);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

async function start() {
  try {
    await connectDB(process.env.MONGO_URI);
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}

if (require.main === module) {
  start();
}

module.exports = app;
