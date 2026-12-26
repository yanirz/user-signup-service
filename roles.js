const fs = require('fs');

const FILE = process.env.ROLES_FILE || 'roles.txt';

// One "role:username" per line
function addRole(username, role) {
  fs.appendFileSync(FILE, `${role}:${username}\n`);
}

function roleOf(username) {
  const lines = fs.readFileSync(FILE, 'utf8').split('\n').reverse();
  const line = lines.find((entry) => entry.slice(entry.indexOf(':') + 1) === username);
  return line ? line.slice(0, line.indexOf(':')) : null;
}

module.exports = { addRole, roleOf };
