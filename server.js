const express = require('express');
const crypto = require('crypto');

const app = express();
app.use(express.json());

// In-memory user store
const users = new Map();
const sessions = new Map();
const notes = new Map();

function currentUser(req) {
  return sessions.get((req.headers.authorization || '').replace('Bearer ', '')) || null;
}

app.post('/signup', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'username, email, and password are required' });
  }

  if (users.has(username)) {
    return res.status(409).json({ error: 'Username already exists' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');

  users.set(username, { username, email, passwordHash: `${salt}:${hash}`, createdAt: new Date().toISOString() });

  res.status(201).json({ message: 'User created', username, email });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'username and password are required' });
  }

  const user = users.get(username);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const [salt, storedHash] = user.passwordHash.split(':');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');

  if (hash !== storedHash) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, user.username);
  res.json({ message: 'Login successful', token });
});

app.get('/users', (req, res) => {
  const list = [...users.values()].map(({ username, email, createdAt }) => ({ username, email, createdAt }));
  res.json(list);
});

app.post('/notes', (req, res) => {
  const owner = currentUser(req);
  if (!owner) return res.status(401).json({ error: 'Sign in first' });
  if (String(req.body.text || '').length > 10000) return res.status(413).json({ error: 'Note is too long' });
  const id = crypto.randomUUID();
  notes.set(id, { id, owner, text: String(req.body.text || '') });
  res.status(201).json({ id });
});

app.get('/notes/:id', (req, res) => {
  const reader = currentUser(req);
  if (!reader) return res.status(401).json({ error: 'Sign in first' });
  const note = notes.get(req.params.id);
  if (!note || note.owner !== reader) return res.status(404).json({ error: 'Not found' });
  res.json(note);
});

app.get('/notes', (req, res) => {
  const owner = currentUser(req);
  if (!owner) return res.status(401).json({ error: 'Sign in first' });
  res.json([...notes.values()].filter((note) => note.owner === owner));
});

app.delete('/notes/:id', (req, res) => {
  const reader = currentUser(req);
  if (!reader) return res.status(401).json({ error: 'Sign in first' });
  if (notes.get(req.params.id)?.owner !== reader || !notes.delete(req.params.id)) return res.status(404).json({ error: 'Not found' });
  res.status(204).end();
});

app.get('/notes-export', (req, res) => {
  const owner = currentUser(req);
  if (!owner) return res.status(401).json({ error: 'Sign in first' });
  res.json([...notes.values()].filter((note) => note.owner === owner));
});

app.get('/stats', (req, res) => {
  res.json({ users: users.size, notes: notes.size });
});

require('./sharing')(app, notes, currentUser);

require('./noteSearch')(app, notes, currentUser);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
