const express = require('express');
const fs = require('fs');
const path = require('path');

const REPORTS_DIR = process.env.REPORTS_DIR || '/var/reports';
const app = express();

app.get('/reports/download', (req, res) => {
  const file = path.join(REPORTS_DIR, String(req.query.name));
  fs.readFile(file, (err, body) => {
    if (err) return res.status(404).json({ error: 'Report not found' });
    res.type('application/octet-stream').send(body);
  });
});

app.listen(4000, '127.0.0.1');
