import { useState } from 'react';
import { profile, terminalCode } from '../data/resume';
import { GlowText } from './GlowText';

interface HeroProps {
  onOpenCert: () => void;
}

export function Hero({ onOpenCert }: HeroProps) {
  const [gradSrc, setGradSrc] = useState(profile.graduationPhoto);

  return (
    <section id="hero" className="hero">
      <div className="container hero__grid">
        <div className="hero__left">
          <div className="status-pill">
            <span className="status-pill__dot" />
            CURRENT_STATUS: <GlowText>{profile.status}</GlowText>
          </div>

          <h1 className="hero__title">
            {profile.tagline}{' '}
            <span className="hero__title-accent glow-text">{profile.taglineHighlight}</span>
          </h1>

          <p className="hero__summary">
            I specialize in <GlowText>Full-Stack Developer</GlowText> roles across{' '}
            <GlowText>HR/Payroll</GlowText>, <GlowText>Banking</GlowText>, and{' '}
            <GlowText>Healthcare</GlowText> — building stable systems from UI to database with{' '}
            <GlowText>Java</GlowText>, <GlowText>Spring Boot</GlowText>, <GlowText>React</GlowText>, and cloud-native
            tooling.
          </p>

          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dot terminal__dot--red" />
              <span className="terminal__dot terminal__dot--yellow" />
              <span className="terminal__dot terminal__dot--green" />
              <span className="terminal__filename glow-text">RamaPortfolioPipeline.java</span>
            </div>
            <pre className="terminal__code">
              <code>{terminalCode}</code>
            </pre>
          </div>
        </div>

        <div className="hero__right">
          <div className="profile-card profile-card--featured">
            <div className="profile-card__badge">
              <span className="profile-card__badge-rank glow-text">Graduate</span>
              <span className="profile-card__badge-label">SAU · MS CIS · 2024</span>
            </div>

            <div className="profile-card__image-wrap">
              <img
                src={gradSrc}
                alt="Rama Krishna Popuri graduation photo"
                className="profile-card__image profile-card__image--graduation"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => setGradSrc('/images/graduation-placeholder.svg')}
              />
              <div className="profile-card__glow" aria-hidden="true" />
            </div>

            <div className="profile-card__footer">
              <div className="profile-card__meta-row">
                <span className="profile-card__meta-key">UUID</span>
                <span className="profile-card__meta-val glow-text">{profile.uuid}</span>
              </div>
              <button className="profile-card__meta-row profile-card__meta-row--clickable" onClick={onOpenCert}>
                <span className="profile-card__meta-key">CERTIFICATION</span>
                <span className="profile-card__meta-val profile-card__meta-val--accent glow-text">
                  AWS SOLUTIONS ARCHITECT ↗
                </span>
              </button>
              <div className="profile-card__meta-row">
                <span className="profile-card__meta-key">EXPERIENCE INDEX</span>
                <span className="profile-card__meta-val profile-card__meta-val--teal glow-text">
                  {profile.yearsOfExperience} YEARS ACTIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
