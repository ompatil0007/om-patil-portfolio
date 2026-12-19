import { skillGroups, levelLabel } from '../../lib/data';
import { PageHead, Reveal } from '../../components/ui';

export const metadata = { title: 'Skills' };

export default function Skills() {
  let n = 0;
  return (
    <>
      <PageHead eyebrow="02 / Skills — selected toolkit" title="Skills"
        intro="Levels are honest and qualitative — no invented percentages. Project Experience means it shipped inside a real system; Know / Use means I work with it confidently." />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        {skillGroups.map((g) => (
          <div key={g.name} className="skill-group">
            <div className="skill-group-head">
              <div><p className="micro-label">{g.code}</p><h3>{g.name}</h3></div>
              <span style={{ color: 'var(--muted)' }}>{g.subtitle}</span>
            </div>
            <div className="skill-grid">
              {g.skills.map(([name, abbr, level]) => { n += 1; return (
                <Reveal key={name + abbr} delay={(n % 6) * 50}>
                  <div className="skill-tile">
                    <span className="skill-num">{String(n).padStart(2, '0')}</span>
                    <span className="skill-abbr">{abbr}</span>
                    <b>{name}</b><span>{levelLabel[level]}</span>
                  </div>
                </Reveal>); })}
            </div>
          </div>
        ))}
        <div className="info-card">
          <h3>Currently learning</h3>
          <p>AI Agents with Vertex AI Reasoning Engine and Agent Builder (Google Cloud) and Building Agentic AI Apps with the GitHub Copilot SDK — both in progress on Coursera.</p>
        </div>
      </section>
    </>
  );
}
