const express = require('express');
const { exec } = require('child_process');

const app = express();

app.get('/diagnostics/ping', (req, res) => {
  exec(`ping -c 1 ${req.query.host}`, (error, stdout) => {
    if (error) return res.status(502).json({ reachable: false });
    res.json({ reachable: true, output: stdout });
  });
});

app.listen(process.env.DIAGNOSTICS_PORT || 3100);
