const express = require('express');
const { saveNote, noteView } = require('./utils/format');

module.exports = function notes(requireUser) {
  const router = express.Router();
  router.use(requireUser);
  router.post('/', (req, res) => { saveNote(req.user, req.body); res.status(201).end(); });
  router.get('/:id', (req, res) => {
    const note = noteView(req.user, req.params.id);
    return note ? res.json(note) : res.status(404).end();
  });
  return router;
};
