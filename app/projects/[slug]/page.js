import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '../../../lib/data';
import { KeyPoints, FlowSteps, PrevNext } from '../../../components/ui';

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  return { title: p ? p.title : 'Project', description: p?.description };
}

export default function ProjectDetail({ params }) {
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i === -1) notFound();
  const p = projects[i];
  return (
    <article className="detail">
      <Link href="/projects" className="back-link">← All projects</Link>
      <p className="micro-label" style={{ marginTop: 26 }}>{p.category} · {p.subcategory}</p>
      <h1>{p.title}</h1>
      <p className="lede">{p.subtitle}. {p.description}</p>
      <div className="chip-row">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      <div className="meta-grid">
        <div><span>Year</span>{p.year}</div><div><span>Role</span>{p.role}</div><div><span>Category</span>{p.category}</div>
      </div>
      {(p.liveUrl || p.githubUrl) && (
        <div className="cta-row" style={{ justifyContent: 'flex-start' }}>
          {p.liveUrl && <a className="btn btn-black" href={p.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
          {p.githubUrl && <a className="btn btn-outline" href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
        </div>
      )}
      <div className={`project-visual detail-visual accent-${p.accent}`} aria-hidden="true">
        {p.image ? <img src={p.image} alt="" style={{width:"100%",height:"100%",objectFit:"cover",position:"absolute",inset:0}}/> : <span className="project-icon" style={{ fontSize: 110 }}>{p.icon}</span>}<span className="project-visual-dots" />
      </div>
      <h2>The Problem</h2><p className="body">{p.problem}</p>
      <h2>The Solution</h2><p className="body">{p.solution}</p>
      <h2>How it works</h2><FlowSteps steps={p.steps} />
      {p.architecture?.length > 0 && (<><h2>Architecture</h2>
        <ul>{p.architecture.map((a) => <li key={a} style={{ color: 'var(--muted)', lineHeight: 1.9 }}>{a}</li>)}</ul></>)}
      <h2>Project Summary</h2><KeyPoints points={p.keyPoints} />
      <h2>Skills used</h2>
      <div className="chip-row">{p.skills.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      <PrevNext base="/projects" prev={projects[i - 1]} next={projects[i + 1]} />
    </article>
  );
}
