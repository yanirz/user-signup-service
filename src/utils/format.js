const notes = new Map();

function titleCase(text) {
  return text.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function saveNote(user, { id, title, body }) {
  notes.set(id, { id, title, body, ownerId: user.id });
}

function noteView(user, id) {
  const note = notes.get(id);
  if (!note || note.ownerId !== user.id) return null;
  return { id: note.id, title: titleCase(note.title), body: note.body };
}

module.exports = { titleCase, saveNote, noteView };
