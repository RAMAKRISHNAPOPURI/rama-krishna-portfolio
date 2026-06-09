import { connectLinks, profile } from '../data/resume';
import { GlowText } from './GlowText';

const iconMap: Record<string, JSX.Element> = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 7 10-7" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 4.126 0 2.062 2.062 0 0 1-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
};

export function Contact() {
  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="connect">
          <div className="connect__header">
            <div className="status-pill status-pill--inline">
              <span className="status-pill__dot" />
              SYSTEM.READY() // <GlowText>CHANNELS_OPENED</GlowText>
            </div>
            <h2 className="connect__title">
              Let&apos;s Build Something <GlowText>Unforgettable.</GlowText>
            </h2>
            <p className="connect__desc">
              Open to <GlowText>Full-Stack Developer</GlowText> roles. Plug me directly into your engineering framework
              — I ship stable, production-ready systems from day one.
            </p>
          </div>

          <div className="connect__grid">
            {connectLinks.map((link) => (
              <a key={link.id} className="connect-card" href={link.href} target={link.id === 'linkedin' ? '_blank' : undefined} rel="noreferrer">
                <div className="connect-card__icon">{iconMap[link.icon]}</div>
                <span className="connect-card__label">// {link.label}</span>
                <span className="connect-card__value glow-text">{link.value}</span>
              </a>
            ))}
          </div>

          <p className="connect__location">
            // LOCATION: <GlowText>{profile.location}</GlowText>
          </p>
        </div>
      </div>
    </section>
  );
}
