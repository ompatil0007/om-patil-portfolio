'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export function Typing({ text, as: Tag = 'h1', className = '' }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(text.length); return; }
    setN(0);
    const id = setInterval(() => setN((v) => { if (v >= text.length) { clearInterval(id); return v; } return v + 1; }), 42);
    return () => clearInterval(id);
  }, [text]);
  return <Tag className={className}>{text.slice(0, n)}<span className="type-caret" aria-hidden="true" /></Tag>;
}

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${shown ? 'reveal-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function PageHead({ eyebrow, title, intro }) {
  return (
    <section className="page-head">
      <p className="micro-label">{eyebrow}</p>
      <Typing text={title} className="page-title" />
      {intro && <p className="page-intro">{intro}</p>}
    </section>
  );
}

export function ProjectCard({ p, index }) {
  return (
    <Reveal delay={index * 70}>
      <Link href={`/projects/${p.slug}`} className="project-card">
        <div className={`project-visual accent-${p.accent}`} aria-hidden="true">
          {p.image ? <img src={p.image} alt="" style={{width:"100%",height:"100%",objectFit:"cover",position:"absolute",inset:0}}/> : <span className="project-icon">{p.icon}</span>}
          <span className="project-visual-dots" />
        </div>
        <div className="project-body">
          <p className="micro-label">{p.category} · {p.subcategory}</p>
          <h3>{p.title} <span className="subtitle">— {p.subtitle}</span></h3>
          <p>{p.description}</p>
          <div className="chip-row">{p.tech.slice(0, 6).map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <span className="card-link">View case study →</span>
        </div>
      </Link>
    </Reveal>
  );
}

export function KeyPoints({ points }) {
  const [active, setActive] = useState(0);
  if (!points?.length) return null;
  return (
    <div>
      <div className="pill-row">
        {points.map((k, i) => (
          <button key={k.title} className={`pill ${active === i ? 'pill-active' : ''}`} aria-pressed={active === i} onClick={() => setActive(i)}>{k.title}</button>
        ))}
      </div>
      <p className="keypoint-detail">{points[active].detail}</p>
    </div>
  );
}

export function FlowSteps({ steps }) {
  return (
    <ol className="flow">
      {steps.map((s, i) => (
        <li key={s.title}><span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
          <div><strong>{s.title}</strong><p>{s.detail}</p></div></li>
      ))}
    </ol>
  );
}

export function Lightbox({ src, alt, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!src) return null;
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <button className="icon-btn lightbox-close" onClick={onClose} aria-label="Close">×</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="lightbox-img" onClick={(e) => e.stopPropagation()} />
    </div>
  );
}

export function PrevNext({ prev, next, base, position }) {
  return (
    <nav className="prev-next" aria-label="More">
      {prev ? <Link href={`${base}/${prev.slug}`}>← Previous<br /><strong>{prev.title}</strong></Link> : <span />}
      {position && <span className="micro-label">{position}</span>}
      {next ? <Link href={`${base}/${next.slug}`} className="prev-next-right">Next →<br /><strong>{next.title}</strong></Link> : <span />}
    </nav>
  );
}
