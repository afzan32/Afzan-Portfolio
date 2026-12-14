const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (rateLimited(ip)) {
    return json({ error: 'Too many messages. Please try again later.' }, 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  // Honeypot: bots fill this hidden field. Pretend success and drop it.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !message) {
    return json({ error: 'Please fill in all fields.' }, 400);
  }
  if (name.length > 100 || email.length > 200 || message.length > 3000) {
    return json({ error: 'One of the fields is too long.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  const scriptUrl = process.env.CONTACT_SCRIPT_URL;
  if (!scriptUrl) {
    return json({ error: 'The contact service is not configured.' }, 500);
  }

  try {
    // The existing Apps Script reads query parameters, so it is called from the
    // server only. The script URL and message text never reach the browser.
    const res = await fetch(scriptUrl + '?' + new URLSearchParams({ name, email, message }), {
      method: 'GET',
      redirect: 'follow',
    });
    if (!res.ok) {
      return json({ error: 'Could not deliver your message. Please try again.' }, 502);
    }
    return json({ ok: true });
  } catch {
    return json({ error: 'Could not deliver your message. Please try again.' }, 502);
  }
}
