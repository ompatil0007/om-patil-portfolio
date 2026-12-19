'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { certificates } from '../lib/data';
import { PrevNext, Lightbox } from './ui';

export default function CertificateDetail() {
  const { slug } = useParams();
  const [zoom, setZoom] = useState(false);
  const i = certificates.findIndex((c) => c.slug === slug);
  if (i === -1) {
    return (
      <article className="detail">
        <Link href="/certificates" className="back-link">← All certificates</Link>
        <h1>Certificate details</h1>
        <p className="lede">No verified record is available for this certificate yet.</p>
      </article>
    );
  }
  const c = certificates[i];
  return (
    <article className="detail">
      <Link href="/certificates" className="back-link">← All certificates</Link>
      <p className="micro-label" style={{ marginTop: 26 }}>{c.platform} · {c.type}</p>
      <h1>{c.title}</h1>
      <p className="lede">{c.description}</p>
      {c.image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.image} alt={`${c.title} certificate`} style={{ width: '100%', borderRadius: 28, margin: '30px 0 14px', border: '1px solid var(--hairline)' }} />
          <button className="btn btn-outline" onClick={() => setZoom(true)}>Enlarge</button>
          <Lightbox src={zoom ? c.image : null} alt={`${c.title} certificate`} onClose={() => setZoom(false)} />
        </>
      ) : (
        <div className="cert-visual accent-violet detail-visual" style={{ height: 240 }}>
          <span className="project-visual-dots" /><b style={{ fontSize: 40 }}>{c.issuer}</b>
        </div>
      )}
      <div className="meta-grid">
        <div><span>Issuer</span>{c.issuer}</div>
        <div><span>Platform</span>{c.platform}</div>
        <div><span>Type</span>{c.type}</div>
        <div><span>Status</span>{c.status}</div>
        <div><span>Date</span>{c.date}</div>
        {c.credentialId && <div><span>Credential ID</span>{c.credentialId}</div>}
      </div>
      <h2>Categories</h2>
      <div className="chip-row">{c.categories.map((cat) => <span key={cat} className="chip">{cat}</span>)}</div>
      {c.verifyUrl && <p style={{ marginTop: 24 }}><a className="btn btn-black" href={c.verifyUrl} target="_blank" rel="noreferrer">Verify credential ↗</a></p>}
      <PrevNext base="/certificates" prev={certificates[i - 1]} next={certificates[i + 1]} position={`${i + 1} / ${certificates.length}`} />
    </article>
  );
}
