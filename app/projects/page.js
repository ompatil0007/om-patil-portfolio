'use client';
import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { projects } from '../../lib/data';
import { PageHead, ProjectCard } from '../../components/ui';

function WorkInner() {
  const params = useSearchParams();
  const cats = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);
  const [active, setActive] = useState(() => {
    const q = params.get('category');
    return cats.find((c) => c.toLowerCase() === (q || '').toLowerCase()) || 'All';
  });
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active);
  const choose = (c) => {
    setActive(c);
    const url = c === 'All' ? '/projects' : `/projects?category=${encodeURIComponent(c.toLowerCase())}`;
    window.history.replaceState(null, '', url);
  };
  return (
    <>
      <PageHead eyebrow="03 / Work — selected projects" title="Selected Work"
        intro="Seven systems across AI, computer vision and full-stack engineering. Open any project for the full case study: problem, solution, architecture and key points." />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <div className="pill-row" role="group" aria-label="Filter projects">
          {cats.map((c) => {
            const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
            return <button key={c} className={`pill ${active === c ? 'pill-active' : ''}`} aria-pressed={active === c} onClick={() => choose(c)}>{c}<span className="count">{count}</span></button>;
          })}
        </div>
        <div className="grid-3">{shown.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}</div>
        {shown.length === 0 && <p className="empty">No projects in this category yet.</p>}
      </section>
    </>
  );
}
export default function Work() { return <Suspense><WorkInner /></Suspense>; }
