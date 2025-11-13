require('dotenv').config();
const express = require('express');
const path = require('path'); // Keep path for potential future static assets or logging
const db = require('./models'); // Correctly points to the models directory
const routes = require('./routes');

const app = express();
const PORT = process.env.APP_PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Removed app.use(express.static(...)) as frontend is separate

// Removed View Engine Setup

// Routes
app.use('/', routes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something broke!', error: err.message });
});

// Start server after DB sync
db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Database synced.');
  });
}).catch(err => {
  console.error('Failed to sync database:', err);
});
