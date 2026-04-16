const express = require('express');
const app = express();
const PORT = 3000;

// GET / — tells the world the API is alive
app.get('/', (req, res) => {
  res.status(200).json({ message: "API is running" });
});

// GET /health — used by load balancers and monitors to check app health
app.get('/health', (req, res) => {
  res.status(200).json({ message: "healthy" });
});

// GET /me — your personal profile endpoint
app.get('/me', (req, res) => {
  res.status(200).json({
    name: "Ayotomiwa Ayorinde",
    email: "ayotomiwavictor1@gmail.com",
    github: "https://github.com/zaamaar"
  });
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
