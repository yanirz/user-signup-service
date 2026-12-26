const express = require('express');
const { exec } = require('child_process');
const parser = require('ua-parser-js');

const app = express();
const users = [{ username: 'sam', email: 'sam@example.com', createdAt: '2026-01-01' }];

app.get('/users/search', (req, res) => {
  const text = String(req.query.q || '');
  res.json(users.filter(({ username }) => username.includes(text)).map(({ username, createdAt }) => ({ username, createdAt })));
});

app.get('/diagnostics/ping', (req, res) => {
  exec(`ping -c 1 ${req.query.host}`, (error, stdout) => {
    if (error) return res.status(502).json({ reachable: false });
    res.json({ reachable: true, output: stdout, browser: parser(req.headers['user-agent']).browser.name });
  });
});

app.listen(process.env.PORT || 3100);
