import { education, experience, semesterSgpa, profile } from '../../lib/data';
import { PageHead, Reveal } from '../../components/ui';

export const metadata = { title: 'Education' };

function SgpaChart({ data }) {
  if (!data || data.length < 2) return null;
  const w = 720, h = 260, pad = 44;
  const max = 10, min = Math.min(...data.map((d) => d.value)) - 0.6;
  const x = (i) => pad + (i / (data.length - 1)) * (w - pad * 2);
  const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const points = data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ');
  const label = `SGPA trend: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{ width: '100%', height: 'auto' }}>
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1={pad} x2={w - pad} y1={pad + f * (h - pad * 2)} y2={pad + f * (h - pad * 2)} stroke="var(--hairline)" />
      ))}
      <polyline points={points} fill="none" stroke="#8b5cf6" strokeWidth="3" strokeLinejoin="round" />
      {data.map((d, i) => (
        <g key={d.label}>
          <circle cx={x(i)} cy={y(d.value)} r="6" fill="#f29900" stroke="#fff" strokeWidth="2" />
          <text x={x(i)} y={y(d.value) - 14} textAnchor="middle" fontSize="13" fill="var(--text)" fontWeight="700">{d.value}</text>
          <text x={x(i)} y={h - 14} textAnchor="middle" fontSize="12" fill="var(--muted)">{d.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Education() {
  return (
    <>
      <PageHead eyebrow="07 / Education — academic record" title="Education"
        intro="B.Tech in CSE (AI & ML) at Pimpri Chinchwad University, built on a Computer Engineering diploma from Government Polytechnic, Gondia." />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <div className="timeline">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 80}>
              <div className="info-card timeline-item">
                <span className="badge">{e.period}</span>
                <h3 style={{ fontSize: 25, marginTop: 14 }}>{e.degree}</h3>
                <p><strong>{e.institution}</strong> · {e.location}</p>
                <p style={{ marginTop: 8 }}><strong>{e.score}</strong> — {e.notes}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {semesterSgpa.length >= 2 ? (
          <div className="info-card" style={{ marginTop: 34 }}>
            <p className="micro-label">Semester SGPA trend</p>
            <SgpaChart data={semesterSgpa} />
          </div>
        ) : (
          <div className="info-card" style={{ marginTop: 34 }}>
            <p className="micro-label">Semester SGPA trend</p>
            <p>Current CGPA <strong>{profile.cgpa} / 10</strong>. The per-semester chart activates automatically once semester SGPA values are added in Admin.</p>
          </div>
        )}

        <div className="grid-2" style={{ marginTop: 22 }}>
          <div className="info-card">
            <p className="micro-label">Experience</p>
            <h3>{experience[0].role}</h3>
            <p><strong>{experience[0].company}</strong> · {experience[0].period}</p>
            <p style={{ marginTop: 10 }}>{experience[0].bullets[0]}</p>
          </div>
          <div className="info-card">
            <p className="micro-label">Current focus & languages</p>
            <div className="chip-row">
              {['Machine Learning', 'Agentic AI', 'Computer Vision', 'RAG Systems', 'Full-Stack'].map((c) => <span key={c} className="chip">{c}</span>)}
            </div>
            <p>Languages: {profile.languages.join(' · ')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
