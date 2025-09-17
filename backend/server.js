const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Get all songs
app.get('/api/songs', (req, res) => {
  db.all('SELECT * FROM songs', [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Add a song
app.post('/api/songs', (req, res) => {
  const { title, artist } = req.body;
  db.run('INSERT INTO songs (title, artist) VALUES (?, ?)', [title, artist], function(err) {
    if (err) return res.status(500).send(err.message);
    res.json({ id: this.lastID, title, artist });
  });
});

// Play song
app.post('/api/play/:id', (req, res) => {
  const id = req.params.id;
  db.run('UPDATE songs SET played = 1 WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).send(err.message);
    res.sendStatus(200);
  });
});

// Delete song
app.delete('/api/songs/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM songs WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).send(err.message);
    res.sendStatus(200);
  });
});

// Get recently played songs
app.get('/api/recent', (req, res) => {
  db.all('SELECT * FROM songs WHERE played = 1', [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Search songs by title or artist
app.get('/api/search', (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: 'Search query is required' });

  const sql = `SELECT * FROM songs WHERE title LIKE ? OR artist LIKE ?`;
  const term = `%${query}%`;

  db.all(sql, [term, term], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
