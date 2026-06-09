import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/resume';

interface HeaderProps {
  onOpenCert?: () => void;
}

export function Header({ onOpenCert }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <button className="brand" onClick={() => scrollTo('hero')} aria-label="Go to home">
          <span className="brand__dot" />
          <span className="brand__name glow-text">{profile.shortName}</span>
          <span className="brand__version">{profile.version}</span>
        </button>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <button key={link.id} className="nav__link glow-text" onClick={() => scrollTo(link.id)}>
              // {link.label}
            </button>
          ))}
        </nav>

        <div className="header__actions">
          <a className="header__phone glow-text" href={`tel:${profile.phone.replace(/\D/g, '')}`}>
            {profile.phone}
          </a>
          <button className="btn btn--outline" onClick={() => scrollTo('contact')}>
            HIRE ME
          </button>
          {onOpenCert && (
            <button className="btn btn--ghost header__cert-btn" onClick={onOpenCert} title="View AWS Certificate">
              CERT
            </button>
          )}
        </div>

        <button
          className={`menu-toggle ${menuOpen ? 'menu-toggle--open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
