import Link from 'next/link';
import { achievements } from '../../lib/data';
import { PageHead, Reveal } from '../../components/ui';

export const metadata = { title: 'Achievements' };

export default function Achievements() {
  return (
    <>
      <PageHead eyebrow="05 / Achievements — verified results" title="Achievements"
        intro="Competitions and results that can be checked — hackathon wins, national participation, and department recognition." />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <div className="timeline">
          {achievements.map((a, i) => (
            <Reveal key={a.slug} delay={i * 80}>
              <Link href={`/achievements/${a.slug}`} className="info-card timeline-item" style={{ display: 'block' }}>
                <span className="badge">{a.category} · {a.year}</span>
                <h3 style={{ fontSize: 26, marginTop: 14 }}>{a.title}</h3>
                <p><strong>{a.result}</strong></p>
                <p style={{ marginTop: 8 }}>{a.description}</p>
                <p style={{ marginTop: 14 }}><span className="card-link">View details →</span></p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
