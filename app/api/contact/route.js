import fs from 'node:fs';
import path from 'node:path';

const hits = new Map();
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { name = '', email = '', message = '', company = '' } = body;
  if (company) return Response.json({ ok: true }); // honeypot
  const ip = request.headers.get('x-forwarded-for') || 'local', now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (recent.length >= 5) return Response.json({ error: 'Too many messages. Try again later.' }, { status: 429 });
  const n = String(name).trim(), e = String(email).trim(), m = String(message).trim();
  if (n.length < 2 || n.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || m.length < 10 || m.length > 2000)
    return Response.json({ error: 'Please check your name, email and message (10+ characters).' }, { status: 400 });
  hits.set(ip, [...recent, now]);
  try {
    const dir = path.join(process.cwd(), 'data');
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(path.join(dir, 'messages.jsonl'), JSON.stringify({ at: new Date().toISOString(), n, e, m }) + '\n');
  } catch { return Response.json({ error: 'Could not save the message. Please use the social links.' }, { status: 500 }); }
  return Response.json({ ok: true });
}
