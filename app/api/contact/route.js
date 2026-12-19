import fs from 'node:fs';
import path from 'node:path';

const hits = new Map();
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { name = '', email = '', message = '', company = '' } = body;
  if (company) return Response.json({ ok: true });
  const ip = request.headers.get('x-forwarded-for') || 'local', now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (recent.length >= 5) return Response.json({ error: 'Too many messages. Try again later.' }, { status: 429 });
  const n = String(name).replace(/[\r\n]+/g, ' ').trim(), e = String(email).trim(), m = String(message).trim();
  if (n.length < 2 || n.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || m.length < 10 || m.length > 2000)
    return Response.json({ error: 'Please check your name, email and message (10+ characters).' }, { status: 400 });
  hits.set(ip, [...recent, now]);

  const key = (process.env.RESEND_API_KEY || '').trim(), to = (process.env.CONTACT_TO_EMAIL || '').trim();
  try {
    if (key && to) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: 'Portfolio <onboarding@resend.dev>', to: [to], reply_to: e, subject: `Portfolio message from ${n}`, text: `Name: ${n}\nEmail: ${e}\n\n${m}` }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 200)}`);
    } else if (process.env.VERCEL) {
      throw new Error('Env vars missing on this deployment (RESEND_API_KEY / CONTACT_TO_EMAIL)');
    } else {
      const dir = path.join(process.cwd(), 'data');
      fs.mkdirSync(dir, { recursive: true });
      fs.appendFileSync(path.join(dir, 'messages.jsonl'), JSON.stringify({ at: new Date().toISOString(), n, e, m }) + '\n');
    }
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Could not send the message. Please use the social links.' }, { status: 500 });
  }
  return Response.json({ ok: true });
}