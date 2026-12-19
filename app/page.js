'use client';
import { useState } from 'react';
import Link from 'next/link';
import { profile, projects, achievements, education, experience, certificates } from '../lib/data';
import { Typing, Reveal, ProjectCard } from '../components/ui';
import { ResumeModal } from '../components/Chrome';

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <section className="hero wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow"><span className="live-dot" />Open to internships · Pune, India</span>
            <Typing text="Om Patil" />
            <p className="hero-role">{profile.headline}</p>
            <p className="hero-summary">{profile.summary}</p>
            <div className="cta-row" style={{ justifyContent: 'flex-start' }}>
              <Link className="btn btn-black" href="/projects">Explore my work →</Link>
              <Link className="btn btn-outline" href="/contact">Contact me</Link>
              <button className="btn btn-outline" onClick={() => setResumeOpen(true)}>Resume</button>
            </div>
            <div className="hero-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span aria-hidden="true">·</span>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="hero-portrait-ring" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt="Om K. Patil" className="hero-portrait" />
            <div className="float-chip float-chip-a">🏆 SIH 2026 Internal Hackathon Winner</div>
            <div className="float-chip float-chip-b">CGPA {profile.cgpa} · B.Tech AI & ML</div>
            <div className="float-chip float-chip-c">35 Coursera certificates</div>
          </div>
        </div>
        <div className="stat-row">
          <div className="stat"><b>{profile.cgpa}</b><span>B.Tech CGPA</span></div>
          <div className="stat"><b>35</b><span>Coursera certificates (31 + 4)</span></div>
          <div className="stat"><b>{projects.length}</b><span>Projects shipped</span></div>
          <div className="stat"><b>SIH ’26</b><span>Internal Hackathon Winner</span></div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {['Machine Learning', 'Agentic RAG', 'Computer Vision', 'PyTorch', 'FastAPI', 'Next.js', 'Supabase', 'Android', 'YOLOv8', 'PostgreSQL'].concat(['Machine Learning', 'Agentic RAG', 'Computer Vision', 'PyTorch', 'FastAPI', 'Next.js', 'Supabase', 'Android', 'YOLOv8', 'PostgreSQL']).map((s, i) => <span key={i}>{s} ✦</span>)}
        </div>
      </div>

      <section className="section wrap">
        <div className="section-head">
          <div><p className="micro-label">01 / Featured work</p><h2>Built, tested, shipped.</h2></div>
          <Link className="btn btn-outline" href="/projects">View all work →</Link>
        </div>
        <div className="grid-3">{featured.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}</div>
      </section>

      <section className="section wrap">
        <p className="micro-label">02 / Direction</p>
        <h2 style={{ marginBottom: 34 }}>Practical systems,<br />not demos.</h2>
        <div className="direction-grid">
          {[['Focus', 'ML systems, computer vision and agentic AI that work under real constraints — offline, on-device, in production.'],
            ['Approach', 'Train, validate across scenarios, analyse failures, iterate. Every project here has a problem, a system, and evidence.'],
            ['Interests', 'Agentic RAG, urban ML, campus-scale platforms, and research-grade engineering with publishable results.']]
            .map(([t, d], i) => <Reveal key={t} delay={i * 80}><div className="info-card"><h3>{t}</h3><p>{d}</p></div></Reveal>)}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div><p className="micro-label">03 / Coding profiles</p><h2>Find me where<br />builders live.</h2></div>
          <Link className="btn btn-outline" href="/coding-profiles">Live statistics →</Link>
        </div>
        <div className="rows">
          {profile.socials.map((s) => (
            <a key={s.label} className="row-link" href={s.url} target="_blank" rel="noreferrer">
              <b>{s.label}</b><span>{s.handle} ↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <p className="micro-label">04 / Highlights</p>
        <h2 style={{ marginBottom: 34 }}>Proof, not claims.</h2>
        <div className="rows">
          {achievements.map((a) => (
            <Link key={a.slug} className="row-link" href={`/achievements/${a.slug}`}>
              <span><b>{a.title}</b><br /><span>{a.result}</span></span><span>{a.year} →</span>
            </Link>
          ))}
          <Link className="row-link" href="/certificates">
            <span><b>{certificates.length} highlighted certificates</b><br /><span>Microsoft GenAI · IBM RAG & Agentic AI · Google Data Analytics · Blockchain</span></span><span>View all →</span>
          </Link>
        </div>
      </section>

      <section className="section wrap">
        <div className="grid-2">
          <Reveal><div className="info-card">
            <p className="micro-label">05 / Experience</p>
            <h3>{experience[0].role}</h3>
            <p><strong>{experience[0].company}</strong> · {experience[0].period}</p>
            <p style={{ marginTop: 10 }}>{experience[0].bullets[0]}</p>
          </div></Reveal>
          <Reveal delay={90}><div className="info-card">
            <p className="micro-label">06 / Current focus</p>
            <h3>{education[0].degree}</h3>
            <p><strong>{education[0].institution}</strong> · {education[0].score}</p>
            <p style={{ marginTop: 10 }}>{education[0].notes}</p>
            <p style={{ marginTop: 14 }}><Link href="/education" className="card-link">Education record →</Link></p>
          </div></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="panel">
          <p className="micro-label" style={{ color: 'inherit', opacity: .6 }}>07 / Open channel</p>
          <h2>Let’s build something<br />that survives contact<br />with reality.</h2>
          <p>{profile.availability}. Based in {profile.location}. Languages: {profile.languages.join(', ')}.</p>
          <div className="cta-row" style={{ justifyContent: 'flex-start', marginTop: 28 }}>
            <Link className="btn btn-black" href="/contact">Start a conversation →</Link>
            <button className="btn btn-outline" onClick={() => setResumeOpen(true)}>View resume</button>
          </div>
        </div>
      </section>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
