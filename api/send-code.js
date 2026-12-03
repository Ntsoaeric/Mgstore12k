const { cors, sign, b64, userExists, body, crypto } = require('./_lib');

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  try {
    const b = await body(req);
    const email = String(b.email || '').trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ ok: false, error: 'email' });

    if (!(await userExists(email))) return res.status(200).json({ ok: true, token: b64({ e: email, x: 0, h: 'x' }) });

    const code = String(crypto.randomInt(100000, 1000000));
    const exp = Date.now() + 10 * 60 * 1000;
    const token = b64({ e: email, x: exp, h: sign(email, code, exp) });

    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'MG STORE', email: process.env.SENDER_EMAIL },
        to: [{ email }],
        subject: 'Votre code MG STORE : ' + code,
        htmlContent:
          '<div style="font-family:Arial,sans-serif;max-width:420px;margin:auto;padding:24px;background:#0b0b0b;color:#fff;border-radius:14px;text-align:center">' +
          '<h2 style="color:#ff2d3d;margin:0 0 8px">MG STORE</h2>' +
          '<p style="color:#ccc">Votre code de vérification :</p>' +
          '<div style="font-size:34px;font-weight:800;letter-spacing:8px;margin:14px 0">' + code + '</div>' +
          '<p style="color:#999;font-size:13px">Valable 10 minutes. Si vous n\'avez rien demandé, ignorez cet email.</p></div>'
      })
    });
    if (!r.ok) {
      console.error('Brevo', r.status, await r.text());
      return res.status(502).json({ ok: false, error: 'mail' });
    }
    return res.status(200).json({ ok: true, token });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: 'server' });
  }
};
