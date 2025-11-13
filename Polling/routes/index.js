const express = require('express');
const router = express.Router();
const pollController = require('../controllers/poll.controller');

// API endpoints
router.get('/api/questions/create-form-data', pollController.getCreateQuestionFormData); // To get employees for selection
router.post('/api/questions', pollController.createQuestion);

router.get('/api/questions', pollController.getQuestionsForAnswer); // To get all questions and employees
router.post('/api/answers', pollController.submitAnswers);

router.get('/api/results', pollController.getResults);

// Optional: A root endpoint for API status
router.get('/api', (req, res) => res.json({ message: 'MicroPOS API is running!' }));

// Catch-all for non-API routes (will be handled by frontend in production)
router.get('*', (req, res) => {
  res.status(404).json({ message: 'API endpoint not found.' });
});

module.exports = router;
