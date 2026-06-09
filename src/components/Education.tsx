import { certifications, education } from '../data/resume';
import { GlowText } from './GlowText';

interface EducationProps {
  onOpenCert: (certId: string) => void;
}

export function Education({ onOpenCert }: EducationProps) {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">// CREDENTIALS ARRAY</p>
          <h2 className="section__title">
            Education & <GlowText>Certifications</GlowText>
          </h2>
        </div>

        <div className="credentials-grid">
          <article className="credential-card">
            <div className="credential-card__icon">🎓</div>
            <p className="credential-card__label">// EDUCATION</p>
            <h3 className="credential-card__title">{education.degree}</h3>
            <p className="credential-card__subtitle">
              {education.school} · {education.location}
            </p>
            <span className="credential-card__badge glow-text">{education.badge}</span>
            <p className="credential-card__date">Graduated {education.year}</p>
          </article>

          {certifications.map((cert) => (
            <button
              key={cert.id}
              className="credential-card credential-card--cert"
              onClick={() => onOpenCert(cert.id)}
              type="button"
            >
              <div className="credential-card__icon">☁️</div>
              <p className="credential-card__label">// CERTIFICATION · CLICK TO VIEW</p>
              <h3 className="credential-card__title glow-text">{cert.name}</h3>
              <p className="credential-card__subtitle">
                {cert.level} · {cert.issuer}
              </p>
              <span className="credential-card__badge credential-card__badge--aws glow-text">{cert.badge}</span>
              <p className="credential-card__date">
                Earned {cert.year} · <span className="credential-card__open">Open Certificate ↗</span>
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
