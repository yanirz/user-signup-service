const { execSync } = require('child_process');

function archiveExports(label) {
  if (!label) throw new Error('label is required');
  return execSync(`tar -czf /tmp/${label}.tgz exports`);
}

module.exports = { archiveExports };
