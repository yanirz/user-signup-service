module.exports = function addSearch(app, notes, currentUser) {
  app.get('/notes-search', (req, res) => {
    if (!currentUser(req)) return res.status(401).json({ error: 'Sign in first' });
    const words = String(req.query.q || '');
    res.json([...notes.values()].filter((note) => note.text.includes(words)));
  });
};
