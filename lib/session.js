const crypto = require("crypto");

const SECRET = process.env.SESSION_SECRET || "session";

function sign(username) {
  return username + "." + crypto.createHmac("sha256", SECRET).update(username).digest("hex");
}

function verify(token) {
  const [username, mac] = String(token).split(".");
  return mac === sign(username).split(".")[1] ? username : null;
}

module.exports = { sign, verify };
