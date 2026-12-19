const fs = require('fs-extra');
const path = require('path');
const file = path.join(__dirname, 'data.json');
let db = { users: {}, groups: {}, owners: [], defaultPrefix: null };
if (fs.existsSync(file)) { try { db = JSON.parse(fs.readFileSync(file)); } catch {} if (!db.owners) db.owners = []; if (!db.users) db.users = {}; if (!db.groups) db.groups = {}; }
function save() { fs.writeFileSync(file, JSON.stringify(db, null, 2)); }
function cleanNum(j) { return String(j).replace(/[^0-9]/g, '').split(':')[0]; }
function addOwner(j) { let n = cleanNum(j); if (!n) return; if (!db.owners.includes(n)) { db.owners.push(n); if (!db.users[n]) db.users[n] = {}; db.users[n].isOwner = true; db.users[n].joined = Date.now(); save(); console.log(`[OWNER] New owner: ${n} | Total: ${db.owners.length}`); } return n; }
function getPrefixForUser(j, def) { let n = cleanNum(j); if (db.users[n] && db.users[n].prefix) return db.users[n].prefix; return def; }
function setPrefixForUser(j, p) { let n = cleanNum(j); if (!db.users[n]) db.users[n] = {}; db.users[n].prefix = p; save(); return p; }
function getUser(j) { let n = cleanNum(j); if (!db.users[n]) { db.users[n] = { xp: 0, level: 1, banned: false, joined: Date.now() }; save(); } return db.users[n]; }
function getGroup(j) { if (!db.groups[j]) { db.groups[j] = { antilink: false, antibot: false, antiword: false, welcome: false }; save(); } return db.groups[j]; }
module.exports = { db, save, getUser, getGroup, addOwner, cleanNum, getPrefixForUser, setPrefixForUser };
