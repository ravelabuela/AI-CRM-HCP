const express = require('express');
const cors = require('cors');
const { runWorkflow } = require('./agent.js');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/interaction', (req, res) => {
  const text = req.body?.text || '';
  if (!text.trim()) {
    return res.status(400).json({ detail: 'Text is required' });
  }

  const result = runWorkflow(text);
  return res.json(result);
});

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`CRM agent API listening on http://localhost:${port}`);
});
