'use client';
import { useCallback, useEffect, useState } from 'react';
import { codingProfiles } from '../../lib/data';
import { PageHead, Reveal } from '../../components/ui';

export default function Profiles() {
  const [github, setGithub] = useState(null);
  const [updated, setUpdated] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stale, setStale] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('https://api.github.com/users/ompatil0007');
      if (!res.ok) throw new Error('github');
      const u = await res.json();
      const stats = { repos: u.public_repos, followers: u.followers, following: u.following, since: new Date(u.created_at).getFullYear() };
      setGithub(stats); setStale(false);
      localStorage.setItem('op_github_cache', JSON.stringify({ stats, at: Date.now() }));
    } catch {
      const cache = JSON.parse(localStorage.getItem('op_github_cache') || 'null');
      if (cache) { setGithub(cache.stats); setStale(true); }
    } finally {
      setLoading(false);
      setUpdated(new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }));
    }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  const rich = {
    GitHub: github ? [['Public repos', github.repos], ['Followers', github.followers], ['Following', github.following], ['On GitHub since', github.since]] : null,
    LinkedIn: [['Headline', 'AI/ML + Full-Stack'], ['Certifications listed', 25], ['Skills listed', 72], ['Status', 'Open to work']],
    Coursera: [['Course certificates', 31], ['Specializations', 4], ['In progress', 2], ['Association', 'PCU']],
  };

  return (
    <>
      <PageHead eyebrow="04 / Profiles — live statistics" title="Coding Profiles"
        intro="Live where an API allows it, honestly labelled where it doesn't. If a source fails, the last known values are shown and marked stale — never invented numbers." />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <div className="info-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 22 }}>
          <span><span className="live-dot" /><strong>Live Sync Active</strong>{updated && <span style={{ color: 'var(--muted)' }}> · Last updated {updated}{stale ? ' · showing cached GitHub values' : ''}</span>}</span>
          <button className="btn btn-black btn-sm" onClick={refresh} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh Statistics'}</button>
        </div>
        <div className="grid-2">
          {codingProfiles.map((p, i) => (
            <Reveal key={p.platform} delay={i * 70}>
              <div className="profile-card">
                <p className="micro-label">{p.source}</p>
                <h3>{p.platform}</h3>
                <p style={{ color: 'var(--muted)' }}>@{p.handle}</p>
                {rich[p.platform] ? (
                  <div className="profile-stats">
                    {rich[p.platform].map(([k, v]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}
                  </div>
                ) : p.platform === 'GitHub' ? <p style={{ color: 'var(--muted)', margin: '18px 0' }}>Loading live GitHub statistics…</p>
                  : <p style={{ color: 'var(--muted)', margin: '18px 0' }}>Stats appear here once the profile is active — no fake numbers.</p>}
                <a className="card-link" href={p.url} target="_blank" rel="noreferrer">Visit profile ↗</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
