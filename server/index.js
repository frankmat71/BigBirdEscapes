const express = require('express');
const path = require('path');
const app = express();

// Serve Angular dist folder
app.use(express.static(path.join(__dirname, '../dist/frank-bird')));

// Fallback to index.html for Angular routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/frank-bird/index.html'));
});

// Example API endpoint
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Node.js!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
