const sqlite3 = require('sqlite3').verbose();
const fs = require('fs'); // ✅ Add this line

const db = new sqlite3.Database('music.db');

const schema = fs.readFileSync('./schema.sql', 'utf8');

db.serialize(() => {
  db.exec(schema, (err) => {
    if (err) {
      console.error('Error executing schema:', err.message);
    } else {
      console.log('Database schema initialized.');
    }
  });
});

module.exports = db;
//nodejs