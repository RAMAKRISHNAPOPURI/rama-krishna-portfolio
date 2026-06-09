import { experiences } from '../data/resume';
import { GlowText } from './GlowText';

export function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <div className="section__header section__header--center">
          <p className="section__eyebrow">// PERFORMANCE LOGS</p>
          <h2 className="section__title">
            Professional <GlowText>Lifecycles</GlowText>
          </h2>
        </div>

        <div className="lifecycle">
          {experiences.map((job, index) => (
            <article
              key={job.company}
              className={`lifecycle__item lifecycle__item--${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="lifecycle__content">
                <p className={`lifecycle__track lifecycle__track--${job.trackColor}`}>
                  // <GlowText>{job.track}</GlowText>
                </p>
                <h3 className="lifecycle__role">{job.role}</h3>
                <p className="lifecycle__company glow-text">{job.company}</p>
                <ul className="lifecycle__list">
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="lifecycle__tech">
                  {job.tech.map((t) => (
                    <span key={t} className="tech-chip glow-text">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lifecycle__node">
                <span className={`lifecycle__dot lifecycle__dot--${job.trackColor}`} />
              </div>

              <div className="lifecycle__date">
                <span>{job.period}</span>
                <span className="lifecycle__location">{job.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
