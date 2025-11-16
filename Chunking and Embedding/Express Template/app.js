const express = require('express');
const app = express();
const port = 3000;

const dotenv = require('dotenv');
dotenv.config();

const apiKey = process.env.API_KEY;

// Middleware to parse JSON bodies
app.use(express.json());

// POST endpoint /endpoint
app.post('/endpoint', (req, res) => {
  const { question } = req.body;

  // Check if question exists
  if (!question) {
    return res.status(400).json({
      error: 'Question field is required',
      received: req.body,
    });
  }

  // Process the question and return a response
  const response = {
    question: question,
    answer: `This is a response to your question: "${question}"`,
    timestamp: new Date().toISOString(),
    id: Math.random().toString(36).substr(2, 9),
  };

  res.json(response);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
