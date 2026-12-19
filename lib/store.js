// Client data layer: Supabase REST when configured, localStorage fallback otherwise.
// Set NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY to go fully live
// (schema in supabase/schema.sql). Until then visitors/messages/admin edits persist
// in this browser so every feature works end-to-end in demo/local mode.
const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
export const supabaseConfigured = Boolean(SB_URL && SB_KEY);

async function sbInsert(table, row) {
  const res = await fetch(`${SB_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error('supabase insert failed');
}
async function sbCount(table) {
  const res = await fetch(`${SB_URL}/rest/v1/${table}?select=id`, {
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, Prefer: 'count=exact', Range: '0-0' },
  });
  const range = res.headers.get('content-range') || '';
  const total = parseInt(range.split('/')[1], 10);
  return Number.isFinite(total) ? total : null;
}

const ls = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
export const localStore = ls;

export function sessionId() {
  let id = ls.get('op_session', null);
  if (!id) { id = Math.random().toString(36).slice(2) + Date.now().toString(36); ls.set('op_session', id); }
  return id;
}

export async function recordVisit(page) {
  const row = {
    page, referrer: document.referrer || 'direct',
    user_agent: navigator.userAgent,
    device: /Mobi|Android/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop',
    session_id: sessionId(), visited_at: new Date().toISOString(),
  };
  // local log (always, powers admin in local mode; dedupe same page 30 min)
  const visits = ls.get('op_visits', []);
  const last = visits[visits.length - 1];
  if (!last || last.page !== page || Date.now() - new Date(last.visited_at).getTime() > 30 * 60 * 1000) {
    visits.push(row); ls.set('op_visits', visits.slice(-2000));
  }
  if (supabaseConfigured) { try { await sbInsert('visitors', row); } catch {} }
  return visitorCount();
}

export async function visitorCount() {
  if (supabaseConfigured) {
    try { const n = await sbCount('visitors'); if (n !== null) return n; } catch {}
  }
  const visits = ls.get('op_visits', []);
  return new Set(visits.map((v) => v.session_id)).size;
}

export async function sendMessage(msg) {
  const row = { ...msg, is_read: false, created_at: new Date().toISOString() };
  const messages = ls.get('op_messages', []);
  messages.unshift(row); ls.set('op_messages', messages);
  if (supabaseConfigured) { try { await sbInsert('messages', { name: msg.name, email: msg.email, phone: msg.phone || null, subject: msg.subject, message: msg.message }); } catch {} }
  return row;
}
