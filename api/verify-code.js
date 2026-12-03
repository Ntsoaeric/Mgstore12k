const { cors, sign, unb64, body, crypto } = require('./_lib');

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  try {
    const b = await body(req);
    const code = String(b.code || '').trim();
    const t = unb64(String(b.token || ''));
    if (!/^\d{6}$/.test(code) || !t.e || !t.x || Date.now() > t.x) return res.status(400).json({ ok: false, error: 'invalid' });
    const good = Buffer.from(sign(t.e, code, t.x));
    const given = Buffer.from(String(t.h));
    if (good.length !== given.length || !crypto.timingSafeEqual(good, given)) return res.status(400).json({ ok: false, error: 'invalid' });
    return res.status(200).json({ ok: true, email: t.e });
  } catch (e) {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }
};
