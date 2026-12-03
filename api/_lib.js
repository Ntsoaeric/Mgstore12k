const crypto = require('crypto');
const DB = 'https://mg-store-882-default-rtdb.firebaseio.com';

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}
function secret() {
  const s = process.env.CODE_SECRET;
  if (!s) throw new Error('CODE_SECRET manquant');
  return s;
}
function sign(email, code, exp) {
  return crypto.createHmac('sha256', secret()).update(email + '|' + code + '|' + exp).digest('hex');
}
function b64(o) { return Buffer.from(JSON.stringify(o)).toString('base64url'); }
function unb64(t) { return JSON.parse(Buffer.from(t, 'base64url').toString()); }
function userKey(email) { return crypto.createHash('sha256').update('mg:' + email).digest('hex'); }
async function userExists(email) {
  const r = await fetch(DB + '/users/' + userKey(email) + '.json');
  const u = await r.json();
  return !!u;
}
async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; }
}
module.exports = { cors, sign, b64, unb64, userExists, body, crypto };
