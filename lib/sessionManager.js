const { useMultiFileAuthState } = require('@whiskeysockets/baileys');
const fs = require('fs-extra');
async function getAuth(folder) { await fs.ensureDir(folder); const { state, saveCreds } = await useMultiFileAuthState(folder); return { state, saveCreds }; }
async function clearSession(folder) { await fs.remove(folder); }
module.exports = { getAuth, clearSession };
