const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;

const db = mysql.createConnection({
  host: 'db',
  user: 'root',
  password: 'rootpass',
  database: 'microdb'
});

app.get('/', (req, res) => {
  db.query('SELECT message FROM messages', (err, results) => {
    if (err) {
      res.send('Erreur de connexion DB : ' + err);
    } else {
      res.json(results);
    }
  });
});

app.listen(port, () => console.log(`Backend running on port ${port}`));
