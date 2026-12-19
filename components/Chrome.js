'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '../lib/data';
import { recordVisit } from '../lib/store';

const NAV = [
  ['Home', '/'], ['Skills', '/skills'], ['Work', '/projects'], ['Profiles', '/coding-profiles'],
  ['Achievements', '/achievements'], ['Certificates', '/certificates'], ['Education', '/education'], ['Contact', '/contact'],
];

export function ResumeModal({ open, onClose }) {
  const variant = profile.resume;
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Resume" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <strong>Resume — Om Patil</strong>
          <button className="icon-btn" onClick={onClose} aria-label="Close resume">×</button>
        </div>
        <iframe className="resume-frame" src={variant.file} title={variant.label} />
        <div className="modal-foot">
          <a className="btn btn-black" href={variant.file} download>Download PDF</a>
          <a className="btn btn-outline" href={variant.file} target="_blank" rel="noreferrer">Open PDF directly ↗</a>
        </div>
      </div>
    </div>
  );
}

export default function Chrome({ children }) {
  const pathname = usePathname() || '/';
  const [theme, setTheme] = useState('light');
  const [menu, setMenu] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [visitors, setVisitors] = useState(null);
  const [progress, setProgress] = useState(0);
  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    const saved = localStorage.getItem('op_theme');
    const initial = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(initial); document.documentElement.dataset.theme = initial;
  }, []);
  useEffect(() => { setMenu(false); if (!isAdmin) recordVisit(pathname).then(setVisitors).catch(() => {}); }, [pathname, isAdmin]);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next); document.documentElement.dataset.theme = next;
    localStorage.setItem('op_theme', next);
  };
  if (isAdmin) return <>{children}</>;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Om Patil home">
          <span className="brand-mark">OP</span><span className="brand-name">Om Patil</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {NAV.map(([label, href]) => (
            <Link key={href} href={href} className={pathname === href || (href !== '/' && pathname.startsWith(href)) ? 'nav-active' : ''}>{label}</Link>
          ))}
        </nav>
        <div className="topbar-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-pressed={theme === 'dark'}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>{theme === 'light' ? '☾' : '☀'}</button>
          <button className="btn btn-black btn-sm" onClick={() => setResumeOpen(true)}>Resume</button>
          <button className="icon-btn menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">{menu ? '×' : '☰'}</button>
        </div>
      </header>
      {menu && (
        <nav className="mobile-menu" aria-label="Mobile">
          {NAV.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
      )}
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="footer-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt="Om Patil" className="footer-photo" />
            <p className="footer-tag">{profile.headline}. Building ML systems, agentic AI and full-stack products from Pune.</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {NAV.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <div className="footer-links">
            <span className="micro-label">Verified contact links</span>
            {profile.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>)}
            <a href={profile.resume.file} target="_blank" rel="noreferrer">Resume ↗</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`mailto:${profile.emailAlt}`}>{profile.emailAlt}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">OM PATIL</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Om K. Patil</span>
          <span aria-label="Total visitors">{visitors === null ? '◉ … visitors' : `◉ ${visitors} visitor${visitors === 1 ? '' : 's'}`}</span>
          <span>Built with Next.js + Supabase</span>
          <Link href="/admin" className="admin-link">ADMIN</Link>
        </div>
      </footer>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
