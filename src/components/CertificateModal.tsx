import { useEffect } from 'react';
import { certifications } from '../data/resume';

interface CertificateModalProps {
  certId: string | null;
  onClose: () => void;
}

export function CertificateModal({ certId, onClose }: CertificateModalProps) {
  const cert = certifications.find((c) => c.id === certId);

  useEffect(() => {
    if (!certId) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [certId, onClose]);

  if (!cert) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={cert.name}>
        <div className="modal__header">
          <div>
            <p className="modal__eyebrow">// CERTIFICATE_VIEWER</p>
            <h3 className="modal__title">{cert.name}</h3>
            <p className="modal__subtitle">
              {cert.level} · {cert.issuer} · {cert.year}
            </p>
          </div>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="modal__body">
          <img
            src={cert.image}
            alt={`${cert.name} certificate`}
            className="modal__cert-image"
            onError={(e) => {
              const img = e.currentTarget;
              img.style.display = 'none';
              const fallback = img.nextElementSibling as HTMLElement | null;
              if (fallback) fallback.hidden = false;
            }}
          />
          <div className="modal__fallback" hidden>
            <div className="modal__fallback-icon">☁️</div>
            <p className="modal__fallback-title">{cert.name}</p>
            <p className="modal__fallback-text">{cert.level} Certification · Earned {cert.year}</p>
            <a className="btn btn--primary" href={cert.pdf} target="_blank" rel="noreferrer">
              Open Certificate PDF
            </a>
          </div>
        </div>

        <div className="modal__footer">
          <a className="btn btn--ghost" href={cert.pdf} target="_blank" rel="noreferrer">
            Download PDF
          </a>
          <button className="btn btn--primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
