module.exports = function addSharing(app, notes, currentUser) {
  app.post('/notes/:id/owner', (req, res) => {
    const caller = currentUser(req);
    if (!caller) return res.status(401).json({ error: 'Sign in first' });
    const note = notes.get(req.params.id);
    if (!note) return res.status(404).json({ error: 'Not found' });
    note.owner = String(req.body.owner || caller);
    res.json({ id: note.id, owner: note.owner });
  });
};
