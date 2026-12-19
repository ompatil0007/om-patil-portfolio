import Link from 'next/link';
import { notFound } from 'next/navigation';
import { achievements } from '../../../lib/data';
import { KeyPoints, FlowSteps, PrevNext } from '../../../components/ui';

export function generateStaticParams() { return achievements.map((a) => ({ slug: a.slug })); }
export function generateMetadata({ params }) {
  const a = achievements.find((x) => x.slug === params.slug);
  return { title: a ? a.title : 'Achievement', description: a?.description };
}

export default function AchievementDetail({ params }) {
  const i = achievements.findIndex((x) => x.slug === params.slug);
  if (i === -1) notFound();
  const a = achievements[i];
  return (
    <article className="detail">
      <Link href="/achievements" className="back-link">← All achievements</Link>
      <p className="micro-label" style={{ marginTop: 26 }}>{a.category} · {a.year} · {a.org}</p>
      <h1>{a.title}</h1>
      <p className="lede"><strong>{a.result}</strong></p>
      <p className="body" style={{ marginTop: 16 }}>{a.description}</p>
      <h2>How it happened</h2><FlowSteps steps={a.steps} />
      <h2>Key points</h2><KeyPoints points={a.keyPoints} />
      {a.skills?.length > 0 && (<><h2>Skills</h2>
        <div className="chip-row">{a.skills.map((s) => <span key={s} className="chip">{s}</span>)}</div></>)}
      <PrevNext base="/achievements" prev={achievements[i - 1]} next={achievements[i + 1]} />
    </article>
  );
}
