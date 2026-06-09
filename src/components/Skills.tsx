import { skillMatrix } from '../data/resume';
import { GlowText } from './GlowText';

const icons: Record<string, JSX.Element> = {
  database: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  ),
  layout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  ),
  brain: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3 3 3 0 0 1-1 2.2V14a4 4 0 0 1-8 0v-1.8A3 3 0 0 1 7 10a3 3 0 0 1 3-3V6a4 4 0 0 1 2-4z" />
      <path d="M9 18a3 3 0 0 0 6 0" />
    </svg>
  ),
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">// INVENTORY MATRIX</p>
          <h2 className="section__title">
            Validated <GlowText>Technical Arsenal</GlowText>
          </h2>
          <p className="section__desc">
            Rigorous full-stack capabilities verified via enterprise software lifecycles across banking, payroll, and
            healthcare domains.
          </p>
        </div>

        <div className="matrix-grid">
          {skillMatrix.map((card) => (
            <article key={card.id} className="matrix-card">
              <div className="matrix-card__top">
                <h3 className="matrix-card__title">
                  {card.id} // <GlowText>{card.track}</GlowText>
                </h3>
                <div className="matrix-card__icon">{icons[card.icon]}</div>
              </div>
              <p className="matrix-card__desc">{card.description}</p>
              <div className="matrix-card__tags">
                {card.skills.map((skill) => (
                  <span key={skill} className="skill-chip glow-text">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
