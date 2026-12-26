const fs = require('fs');

module.exports = function importCustomers(users) {
  const rows = JSON.parse(fs.readFileSync(process.env.PRODUCTION_CUSTOMERS_FILE, 'utf8'));
  for (const row of rows) {
    users.set(row.username, { username: row.username, email: row.email, passwordHash: row.passwordHash, createdAt: row.createdAt });
  }
};
