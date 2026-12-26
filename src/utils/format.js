const notes = new Map();

function titleCase(text) {
  return text.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function saveNote(user, { id, title, body }) {
  notes.set(id, { id, title, body, ownerId: user.id });
}

function trimmed(text) {
  return text.trim().replace(/\s+/g, ' ');
}

function noteView(user, id) {
  const note = notes.get(id);
  if (!note) return null;
  return { id: note.id, title: titleCase(trimmed(note.title)), body: trimmed(note.body) };
}

module.exports = { titleCase, saveNote, noteView };
