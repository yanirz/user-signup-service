const { execSync } = require('child_process');

function archiveExports(label) {
  return execSync(`tar -czf /tmp/${label}.tgz exports`);
}

module.exports = { archiveExports };
// Archives are kept for 30 days.

export const ARCHIVE_DAYS = 30;
