'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { projects, certificates, achievements, profile } from '../../lib/data';
import { localStore, supabaseConfigured } from '../../lib/store';

async function hash(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('op-admin:' + str));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function download(name, text, type = 'text/csv') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [hasPassword, setHasPassword] = useState(true);
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState('overview');
  const [messages, setMessages] = useState([]);
  const [visits, setVisits] = useState([]);
  const [extraCerts, setExtraCerts] = useState([]);
  const [csv, setCsv] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    setHasPassword(Boolean(localStore.get('op_admin_hash', null)));
    setAuthed(sessionStorage.getItem('op_admin') === '1');
    refresh();
  }, []);
  function refresh() {
    setMessages(localStore.get('op_messages', []));
    setVisits(localStore.get('op_visits', []));
    setExtraCerts(localStore.get('op_extra_certs', []));
  }
  async function login(e) {
    e.preventDefault();
    const h = await hash(pw);
    const saved = localStore.get('op_admin_hash', null);
    if (!saved) {
      if (pw.length < 8) { setErr('Choose a password of at least 8 characters.'); return; }
      localStore.set('op_admin_hash', h); setHasPassword(true);
      sessionStorage.setItem('op_admin', '1'); setAuthed(true); setErr('');
      setNotice('Admin password created. Remember it — it protects this dashboard in local mode.');
    } else if (h === saved) {
      sessionStorage.setItem('op_admin', '1'); setAuthed(true); setErr('');
    } else setErr('Incorrect password.');
  }
  const stats = useMemo(() => {
    const sessions = new Set(visits.map((v) => v.session_id)).size;
    const today = visits.filter((v) => new Date(v.visited_at).toDateString() === new Date().toDateString()).length;
    const pages = {};
    visits.forEach((v) => { pages[v.page] = (pages[v.page] || 0) + 1; });
    return { sessions, today, total: visits.length, unread: messages.filter((m) => !m.is_read).length,
      topPages: Object.entries(pages).sort((a, b) => b[1] - a[1]).slice(0, 6) };
  }, [visits, messages]);

  function updateMessages(next) { setMessages(next); localStore.set('op_messages', next); }
  function importCerts() {
    // CSV columns: title,issuer,platform,type,status,date,categories(| separated),verifyUrl,credentialId
    const rows = csv.split('\n').map((l) => l.trim()).filter(Boolean);
    const parsed = rows.map((line) => {
      const [title, issuer, platform, type, status, date, cats, verifyUrl, credentialId] = line.split(',').map((s) => (s || '').trim());
      return { title, issuer, platform: platform || 'Coursera', type: type || 'Course', status: status || 'Completed', date: date || '', categories: (cats || '').split('|').filter(Boolean), verifyUrl: verifyUrl || '', credentialId: credentialId || '' };
    }).filter((r) => r.title);
    const next = [...extraCerts, ...parsed];
    setExtraCerts(next); localStore.set('op_extra_certs', next); setCsv('');
    setNotice(`Imported ${parsed.length} certificate record(s). They are stored locally; with Supabase connected they publish to the live site.`);
  }

  if (!authed) {
    return (
      <div className="admin-shell" style={{ maxWidth: 460, paddingTop: 90 }}>
        <div className="form-card" style={{ textAlign: 'center' }}>
          <span className="brand-mark" style={{ margin: '0 auto 16px' }}>OP</span>
          <h1 style={{ margin: '6px 0' }}>Admin</h1>
          <p style={{ color: 'var(--muted)' }}>{hasPassword ? 'Sign in to manage your portfolio.' : 'First visit — create your admin password (min. 8 characters).'}</p>
          {err && <div className="form-banner form-banner-error">{err}</div>}
          <form onSubmit={login}>
            <div className="field" style={{ textAlign: 'left' }}>
              <label htmlFor="pw">Password</label>
              <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
            </div>
            <button className="btn btn-black" style={{ width: '100%', justifyContent: 'center' }}>{hasPassword ? 'Sign in' : 'Create password & enter'}</button>
          </form>
          <p style={{ marginTop: 18 }}><Link href="/" className="back-link">← View site</Link></p>
        </div>
      </div>
    );
  }

  const shownMessages = messages.filter((m) => JSON.stringify(m).toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="admin-shell">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div><p className="micro-label">Om Patil · Portfolio admin</p><h1 style={{ margin: 0, fontSize: 36 }}>Dashboard</h1></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/" className="small-btn">View site</Link>
          <button className="small-btn" onClick={() => { sessionStorage.removeItem('op_admin'); setAuthed(false); }}>Sign out</button>
        </div>
      </div>
      <p style={{ color: 'var(--muted)' }}>
        Backend: {supabaseConfigured ? 'Supabase connected — visitors/messages are live.' : 'Local mode — data persists in this browser. Connect Supabase (README) to go fully live across devices.'}
      </p>
      {notice && <div className="form-banner form-banner-ok">{notice}</div>}
      <div className="admin-tabs">
        {[['overview', 'Overview'], ['messages', `Messages (${stats.unread} unread)`], ['visitors', 'Visitor Log'], ['content', 'Content'], ['settings', 'Settings & TODOs']]
          .map(([id, label]) => <button key={id} className={`pill ${tab === id ? 'pill-active' : ''}`} aria-pressed={tab === id} onClick={() => { setTab(id); refresh(); }}>{label}</button>)}
      </div>

      {tab === 'overview' && (
        <>
          <div className="stat-row" style={{ margin: '10px 0 22px', maxWidth: 'none' }}>
            <div className="stat"><b>{stats.sessions}</b><span>Unique visitors</span></div>
            <div className="stat"><b>{stats.today}</b><span>Page views today</span></div>
            <div className="stat"><b>{stats.unread}</b><span>Unread messages</span></div>
            <div className="stat"><b>{projects.length + certificates.length + extraCerts.length}</b><span>Content records</span></div>
          </div>
          <div className="admin-card"><h3>Top pages</h3>
            {stats.topPages.length ? <table className="table"><tbody>{stats.topPages.map(([p, n]) => <tr key={p}><td>{p}</td><td>{n} views</td></tr>)}</tbody></table>
              : <p className="empty">No visits recorded yet — browse the site and come back.</p>}
          </div>
        </>
      )}

      {tab === 'messages' && (
        <div className="admin-card">
          <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
            <input placeholder="Search messages…" value={search} onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1, minWidth: 200, padding: '11px 14px', borderRadius: 999, border: '1px solid var(--hairline)', background: 'var(--input)', color: 'var(--text)' }} />
            <button className="small-btn" onClick={() => download('messages.csv', 'name,email,phone,subject,message,created_at\n' + messages.map((m) => [m.name, m.email, m.phone, m.subject, `"${(m.message || '').replaceAll('"', '""')}"`, m.created_at].join(',')).join('\n'))}>Export CSV</button>
          </div>
          {shownMessages.length === 0 ? <p className="empty">No messages yet. Submissions from the Contact page appear here.</p> : (
            <table className="table"><thead><tr><th>From</th><th>Subject / Message</th><th>When</th><th>Actions</th></tr></thead>
              <tbody>{shownMessages.map((m, i) => (
                <tr key={i} style={{ fontWeight: m.is_read ? 400 : 700 }}>
                  <td>{m.name}<br /><span style={{ color: 'var(--muted)' }}>{m.email}{m.phone ? ` · ${m.phone}` : ''}</span></td>
                  <td>{m.subject}<br /><span style={{ color: 'var(--muted)', fontWeight: 400 }}>{m.message}</span></td>
                  <td>{new Date(m.created_at).toLocaleString('en-IN')}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <a className="small-btn" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + m.subject)}`}>Reply</a>{' '}
                    <button className="small-btn" onClick={() => updateMessages(messages.map((x) => x === m ? { ...x, is_read: !x.is_read } : x))}>{m.is_read ? 'Mark unread' : 'Mark read'}</button>{' '}
                    <button className="small-btn" onClick={() => updateMessages(messages.filter((x) => x !== m))}>Delete</button>
                  </td>
                </tr>))}
              </tbody></table>
          )}
        </div>
      )}

      {tab === 'visitors' && (
        <div className="admin-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <h3 style={{ margin: 0 }}>Visitor log ({visits.length})</h3>
            <button className="small-btn" onClick={() => download('visitors.csv', 'visited_at,page,referrer,device,session_id\n' + visits.map((v) => [v.visited_at, v.page, v.referrer, v.device, v.session_id].join(',')).join('\n'))}>Export CSV</button>
          </div>
          {visits.length === 0 ? <p className="empty">No visits recorded yet.</p> : (
            <table className="table"><thead><tr><th>When</th><th>Page</th><th>Referrer</th><th>Device</th></tr></thead>
              <tbody>{[...visits].reverse().slice(0, 200).map((v, i) => (
                <tr key={i}><td>{new Date(v.visited_at).toLocaleString('en-IN')}</td><td>{v.page}</td><td>{v.referrer}</td><td>{v.device}</td></tr>
              ))}</tbody></table>
          )}
        </div>
      )}

      {tab === 'content' && (
        <>
          <div className="admin-card"><h3>Projects ({projects.length})</h3>
            <table className="table"><tbody>{projects.map((p) => <tr key={p.slug}><td><strong>{p.title}</strong></td><td>{p.category}</td><td>{p.featured ? 'Featured' : ''}</td><td><Link href={`/projects/${p.slug}`}>View →</Link></td></tr>)}</tbody></table>
          </div>
          <div className="admin-card"><h3>Achievements ({achievements.length})</h3>
            <table className="table"><tbody>{achievements.map((a) => <tr key={a.slug}><td><strong>{a.title}</strong></td><td>{a.year}</td><td><Link href={`/achievements/${a.slug}`}>View →</Link></td></tr>)}</tbody></table>
          </div>
          <div className="admin-card">
            <h3>Certificates ({certificates.length} seeded + {extraCerts.length} imported)</h3>
            <p style={{ color: 'var(--muted)' }}>Bulk-import your remaining Coursera records. One per line:<br />
              <code>title,issuer,platform,type,status,date,categories(| separated),verifyUrl,credentialId</code></p>
            <textarea className="code" value={csv} onChange={(e) => setCsv(e.target.value)}
              placeholder={'Machine Learning Specialization,Stanford,Coursera,Specialization,Completed,2026,AI/ML|Specializations,https://coursera.org/verify/XXX,XXX'} />
            <p><button className="btn btn-black btn-sm" onClick={importCerts}>Import certificates</button></p>
            {extraCerts.length > 0 && <table className="table"><tbody>{extraCerts.map((c, i) => <tr key={i}><td><strong>{c.title}</strong></td><td>{c.issuer}</td><td>{c.status}</td></tr>)}</tbody></table>}
          </div>
        </>
      )}

      {tab === 'settings' && (
        <div className="admin-card">
          <h3>Profile & launch checklist</h3>
          <table className="table"><tbody>
            <tr><td>Name / headline</td><td>{profile.name} — {profile.headline}</td></tr>
            <tr><td>Email</td><td>{profile.email} · {profile.emailAlt}</td></tr>
            <tr><td>Phone / WhatsApp</td><td>{profile.phone} (WhatsApp enabled)</td></tr>
            <tr><td>Portrait photo</td><td>Added — hero, contact and footer</td></tr>
            <tr><td>Semester SGPA</td><td>TODO: add values in lib/data.js (semesterSgpa) — chart activates automatically</td></tr>
            <tr><td>Certificate images / verify URLs</td><td>TODO: import via Content tab CSV</td></tr>
            <tr><td>Supabase backend</td><td>{supabaseConfigured ? 'Connected' : 'Not connected — see README + supabase/schema.sql'}</td></tr>
            <tr><td>Resumes</td><td>{profile.resume.label} (single resume)</td></tr>
          </tbody></table>
        </div>
      )}
    </div>
  );
}
