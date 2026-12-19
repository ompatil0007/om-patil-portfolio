'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { certificates, certificateTotals } from '../../lib/data';
import { PageHead, Reveal } from '../../components/ui';

const ACCENTS = ['accent-blue', 'accent-violet', 'accent-pink', 'accent-orange', 'accent-yellow'];

export default function Certificates() {
  const cats = useMemo(() => {
    const map = new Map();
    certificates.forEach((c) => c.categories.forEach((cat) => map.set(cat, (map.get(cat) || 0) + 1)));
    return ['All', ...[...map.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k)];
  }, []);
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? certificates : certificates.filter((c) => c.categories.includes(active));
  const countFor = (c) => c === 'All' ? certificates.length : certificates.filter((x) => x.categories.includes(c)).length;
  return (
    <>
      <PageHead eyebrow="06 / Certificates — documented records" title="Certificates"
        intro={`${certificateTotals.course} course certificates + ${certificateTotals.specialization} specialization certificates on Coursera through Pimpri Chinchwad University. This is a count of learning records — the highlighted, verifiable set is below, with the full archive added through Admin import.`} />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <div className="pill-row" role="group" aria-label="Filter certificates">
          {cats.map((c) => (
            <button key={c} className={`pill ${active === c ? 'pill-active' : ''}`} aria-pressed={active === c} onClick={() => setActive(c)}>
              {c}<span className="count">{countFor(c)}</span>
            </button>
          ))}
        </div>
        <div className="grid-3">
          {shown.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 70}>
              <Link href={`/certificates/${c.slug}`} className="cert-card">
                <div className={`cert-visual ${ACCENTS[i % ACCENTS.length]}`}>
                  <span className="project-visual-dots" /><b>{c.issuer}</b>
                </div>
                <div className="cert-body">
                  <p className="micro-label">{c.platform} · {c.type}</p>
                  <h3>{c.title}</h3>
                  <p>{c.issuer} · {c.status} · {c.date}</p>
                  {c.status === 'In Progress' && <p style={{ marginTop: 10 }}><span className="badge badge-progress">In Progress</span></p>}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        {shown.length === 0 && <p className="empty">No certificates in this category yet.</p>}
      </section>
    </>
  );
}
