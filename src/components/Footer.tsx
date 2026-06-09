import { profile } from '../data/resume';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p className="footer__status">
          STATUS // <span className="glow-text">OPTIMIZED_PRODUCTION_LIVE</span>
        </p>
      </div>
    </footer>
  );
}
