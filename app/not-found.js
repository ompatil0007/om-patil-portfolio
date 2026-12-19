import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="not-found wrap">
      <p className="micro-label">Lost in space</p>
      <h1>404</h1>
      <p style={{ color: 'var(--muted)', fontSize: 18 }}>This page drifted out of orbit. The sphere brought you here — let it take you back.</p>
      <div className="cta-row" style={{ marginTop: 30 }}>
        <Link className="btn btn-black" href="/">Back to home</Link>
        <Link className="btn btn-outline" href="/projects">View work</Link>
      </div>
    </section>
  );
}
