const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Root endpoint - health check
app.get('/', (req, res) => {
  res.json({
    status: 'running',
    service: 'OpenClaw Agent',
    project: 'EverLaunch',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Run task endpoint - accepts and logs task requests
app.post('/run-task', (req, res) => {
  const task = req.body;
  console.log(`[${new Date().toISOString()}] Task received:`, JSON.stringify(task, null, 2));
  res.json({
    status: 'received',
    task: task,
    message: 'Task logged successfully',
    timestamp: new Date().toISOString()
  });
});

// Health endpoint for Railway
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`OpenClaw service running on port ${PORT}`);
});
