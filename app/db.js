const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGO_URI is not set');
  }
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
}

function isDBConnected() {
  // 1 = connected
  return mongoose.connection.readyState === 1;
}

module.exports = { connectDB, isDBConnected };
