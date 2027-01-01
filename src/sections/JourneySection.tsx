import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  Globe,
  GraduationCap,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SectionNotch } from '../components/SectionNotch';
import { CERTIFICATES, EDUCATION, EXPERIENCES, UI_COPY } from '../data/portfolio';
import type { CertificateCategory, Locale } from '../types/portfolio';

interface JourneySectionProps {
  locale: Locale;
}

type CertFilter = 'all' | 'bootcamps' | CertificateCategory;

function FigmaMiniLogo() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
      <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 1 1 0-7Z" fill="#F24E1E" />
      <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z" fill="#FF7262" />
      <path d="M12 9h3.5a3.5 3.5 0 1 1 0 7H12V9Z" fill="#1ABCFE" />
      <path d="M8.5 9H12v7H8.5a3.5 3.5 0 1 1 0-7Z" fill="#A259FF" />
      <path d="M8.5 16H12v3.5a3.5 3.5 0 1 1-3.5-3.5Z" fill="#0ACF83" />
    </svg>
  );
}

function MicrosoftLogo({ size = 26 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" role="img" aria-label="Microsoft">
      <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" />
      <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" />
      <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" />
      <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" />
    </svg>
  );
}

function UniversidadGuayaquilCrest() {
  return (
    <div className="edu-logo-badge" title="Universidad de Guayaquil">
      <img
        src="./images/ug-logo.png"
        alt="Universidad de Guayaquil"
        className="edu-logo-img"
      />
    </div>
  );
}

function FranciscanoSalitreLogo() {
  return (
    <div className="edu-logo-badge edu-logo-badge--school" title="Unidad Educativa Franciscano Salitre">
      <img
        src="./images/uefs-logo.jpg"
        alt="Unidad Educativa Franciscano Salitre"
        className="edu-logo-img"
      />
    </div>
  );
}

export function JourneySection({ locale }: JourneySectionProps) {
  const copy = UI_COPY[locale].journey;
  const [certFilter, setCertFilter] = useState<CertFilter>('all');
  const [showAll, setShowAll] = useState(false);
  const [badgeModalOpen, setBadgeModalOpen] = useState(false);

  useEffect(() => {
    if (!badgeModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBadgeModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [badgeModalOpen]);

  const counts = useMemo(
    () => ({
      all: CERTIFICATES.length,
      bootcamps: CERTIFICATES.filter((c) => c.isBootcamp).length,
      ai: CERTIFICATES.filter((c) => c.category === 'ai').length,
      cloud: CERTIFICATES.filter((c) => c.category === 'cloud').length,
      dev: CERTIFICATES.filter((c) => c.category === 'dev').length,
    }),
    [],
  );

  const featuredMicrosoftCert = useMemo(
    () => CERTIFICATES.find((c) => c.id === 'ai-skills-fest-2026'),
    [],
  );

  const regularCerts = useMemo(() => {
    const list = CERTIFICATES.filter((c) => c.id !== 'ai-skills-fest-2026');
    if (certFilter === 'all') return list;
    if (certFilter === 'bootcamps') return list.filter((c) => c.isBootcamp);
    return list.filter((c) => c.category === certFilter);
  }, [certFilter]);

  const showMicrosoftSpotlight =
    Boolean(featuredMicrosoftCert) && (certFilter === 'all' || certFilter === 'ai');

  const visibleCerts =
    certFilter === 'all' && !showAll ? regularCerts.slice(0, 8) : regularCerts;

  const filterButtons: Array<{ key: CertFilter; label: string; count: number }> = [
    { key: 'all', label: copy.filterAll, count: counts.all },
    { key: 'bootcamps', label: copy.filterBootcamps, count: counts.bootcamps },
    { key: 'ai', label: copy.filterAi, count: counts.ai },
    { key: 'cloud', label: copy.filterCloud, count: counts.cloud },
    { key: 'dev', label: copy.filterDev, count: counts.dev },
  ];

  return (
    <section id="journey" className="journey-section">
      <SectionNotch fill="#FAF5EB" position="top" />
      <div className="container">
        <h2 className="section-heading">{copy.title}</h2>
        <p className="journey-bio">{copy.bio}</p>

        <h3 className="subsection-title">{copy.experienceTitle}</h3>
        <div className="experience-stack">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="timeline-card reveal-item">
              <div className="timeline-card-top">
                <div className="timeline-org-wrap">
                  {exp.logo === 'ecuaconexion' && (
                    <span className="exp-brand-badge exp-brand-badge--ec" title="Ecuaconexión S.A.">
                      <img
                        src="./images/ecuaconexion-logo.png"
                        alt="Ecuaconexión S.A."
                        className="edu-logo-img"
                      />
                    </span>
                  )}
                  {exp.logo === 'microsoft' && (
                    <button
                      type="button"
                      className="exp-brand-badge exp-brand-badge--ms exp-brand-badge--clickable"
                      title={copy.viewCredential}
                      onClick={() => setBadgeModalOpen(true)}
                    >
                      <img
                        src="./images/ai-skills-fest-2026.png"
                        alt="Microsoft AI Skills Fest 2026"
                        className="edu-logo-img"
                      />
                    </button>
                  )}
                  {exp.logo === 'ug' && (
                    <span className="exp-brand-badge exp-brand-badge--ug" title="Universidad de Guayaquil">
                      <img src="./images/ug-logo.png" alt="Universidad de Guayaquil" className="edu-logo-img" />
                    </span>
                  )}
                  {exp.logo === 'ikea' && (
                    <span className="exp-brand-badge exp-brand-badge--ikea" title="IKEA · IT Ecuador">
                      <img src="./images/ikea-logo.png" alt="IKEA" className="edu-logo-img" />
                    </span>
                  )}
                  <h4 className="timeline-org">{exp.organization}</h4>
                  {exp.current && <span className="status-pill-orange">{copy.currentBadge}</span>}
                </div>
                <span className="date-pill">{exp.period[locale]}</span>
              </div>

              <div className="timeline-meta">
                <span className="timeline-engagement">{exp.engagement[locale]}</span>
                <span className="timeline-role">{exp.role[locale]}</span>
                <span className="timeline-location">· {exp.location}</span>
              </div>

              <ul className="timeline-bullets">
                {exp.highlights[locale].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {exp.logo === 'microsoft' && (
                <div style={{ marginTop: 18 }}>
                  <button
                    type="button"
                    className="exp-action-pill exp-action-pill--featured"
                    onClick={() => setBadgeModalOpen(true)}
                  >
                    <MicrosoftLogo size={15} />
                    <span>{copy.viewCredential}</span>
                    <Eye size={14} />
                  </button>
                </div>
              )}

              {exp.linkUrl && exp.linkLabel && (
                <div style={{ marginTop: 18 }}>
                  <a
                    href={exp.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="exp-action-pill"
                  >
                    <FigmaMiniLogo />
                    <span>{exp.linkLabel[locale]}</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>

        <div id="education" style={{ scrollMarginTop: '110px' }}>
          <div className="certs-header" style={{ marginBottom: 22 }}>
            <h3 className="subsection-title" style={{ marginBottom: 0 }}>
              {copy.educationTitle}
            </h3>
            <span className="date-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Globe size={13} />
              <span>{copy.languagesBadge}</span>
            </span>
          </div>
          <div style={{ display: 'grid', gap: 20, marginBottom: 56 }}>
            {EDUCATION.map((edu) => (
              <article key={edu.id} className="timeline-card edu-card reveal-item">
                <div className="edu-card-layout">
                  {edu.logo === 'ug' ? <UniversidadGuayaquilCrest /> : <FranciscanoSalitreLogo />}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="timeline-card-top">
                      <div className="timeline-org-wrap">
                        <h4 className="timeline-org">{edu.degree[locale]}</h4>
                      </div>
                      <span className="date-pill">{edu.period[locale]}</span>
                    </div>

                    <div className="timeline-meta" style={{ marginBottom: edu.highlight ? 10 : 16 }}>
                      <span className="timeline-role">{edu.institution}</span>
                      <span className="timeline-location">· {edu.location}</span>
                    </div>

                    {edu.highlight && (
                      <p
                        style={{
                          margin: '0 0 16px',
                          fontSize: '14.5px',
                          lineHeight: 1.5,
                          color: 'var(--ink-muted)',
                        }}
                      >
                        {edu.highlight[locale]}
                      </p>
                    )}

                    <span className="education-status-badge">
                      {edu.completed ? <CheckCircle2 size={14} /> : <GraduationCap size={14} />}
                      <span>{edu.status[locale]}</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Certificates & Bootcamps Showcase */}
          <div className="certs-block reveal-item">
            <div className="certs-header">
              <div>
                <h3 className="subsection-title" style={{ marginBottom: 6 }}>
                  {copy.certificatesTitle}
                </h3>
                <p className="certs-subtitle">{copy.certificatesSubtitle}</p>
              </div>
              <span className="certs-count-pill">
                <Award size={15} />
                <span>{CERTIFICATES.length}</span>
              </span>
            </div>

            <div className="cert-filters" role="tablist" aria-label={copy.certificatesTitle}>
              {filterButtons.map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  role="tab"
                  aria-selected={certFilter === btn.key}
                  className={`cert-filter-btn ${certFilter === btn.key ? 'is-active' : ''}`}
                  onClick={() => {
                    setCertFilter(btn.key);
                    if (btn.key !== 'all') setShowAll(false);
                  }}
                >
                  <span>{btn.label}</span>
                  <span className="cert-filter-count">{btn.count}</span>
                </button>
              ))}
            </div>

            {/* VIP Spotlight Card for Microsoft AI Skills Fest 2026 */}
            {showMicrosoftSpotlight && featuredMicrosoftCert && (
              <article className="ms-spotlight-card">
                <button
                  type="button"
                  className="ms-spotlight-badge-btn"
                  onClick={() => setBadgeModalOpen(true)}
                  aria-label={copy.viewCredential}
                  title={copy.viewCredential}
                >
                  <img
                    src="./images/ai-skills-fest-2026.png"
                    alt="Microsoft AI Skills Fest 2026"
                    className="ms-spotlight-img"
                  />
                </button>

                <div className="ms-spotlight-body">
                  <div className="ms-spotlight-eyebrow">
                    <MicrosoftLogo size={16} />
                    <span>{copy.featuredCredentialLabel}</span>
                    <span className="ms-spotlight-date">· {featuredMicrosoftCert.date[locale]}</span>
                  </div>
                  <h4 className="ms-spotlight-title">{featuredMicrosoftCert.title[locale]}</h4>
                  <p className="ms-spotlight-desc">
                    {locale === 'es'
                      ? 'Validación oficial de competencias avanzadas en Inteligencia Artificial y arquitectura de agentes inteligentes dentro del programa global de Microsoft.'
                      : 'Official validation of advanced competencies in Artificial Intelligence and intelligent agent architecture through Microsoft’s global program.'}
                  </p>
                </div>

                <button
                  type="button"
                  className="pill-btn pill-btn--orange pill-btn--compact"
                  onClick={() => setBadgeModalOpen(true)}
                >
                  <Eye size={15} />
                  <span>{copy.viewCredential}</span>
                </button>
              </article>
            )}

            <div className="certs-grid">
              {visibleCerts.map((cert) => (
                <article key={cert.id} className="cert-card">
                  <div className="cert-card-top">
                    <span className={`cert-tag cert-tag--${cert.category}`}>
                      {cert.isBootcamp ? 'BOOTCAMP' : cert.category.toUpperCase()}
                    </span>
                    <span className="cert-date">{cert.date[locale]}</span>
                  </div>

                  <h4 className="cert-title">{cert.title[locale]}</h4>

                  <div className="cert-card-bottom">
                    <span className="cert-issuer">
                      {cert.issuer === 'Microsoft' && <MicrosoftLogo size={15} />}
                      <span>{cert.issuer}</span>
                    </span>
                    {cert.pdfUrl ? (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-pdf-link"
                      >
                        <span>{copy.viewPdf}</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="cert-verified-pill">
                        <CheckCircle2 size={13} />
                        <span>{copy.verifiedBadge}</span>
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {certFilter === 'all' && regularCerts.length > 8 && (
              <div style={{ marginTop: 24, textAlign: 'center' }}>
                <button
                  type="button"
                  className="pill-btn pill-btn--outline"
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  <span>{showAll ? copy.showLessCerts : copy.showAllCerts}</span>
                  {showAll ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* High-Res Lightbox Modal for Microsoft AI Skills Fest 2026 Credential */}
      {badgeModalOpen && (
        <div
          className="credential-modal-backdrop"
          onClick={() => setBadgeModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Microsoft AI Skills Fest 2026"
        >
          <div className="credential-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="credential-modal-close"
              onClick={() => setBadgeModalOpen(false)}
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>

            <div className="credential-modal-eyebrow">
              <MicrosoftLogo size={18} />
              <span>{copy.featuredCredentialLabel}</span>
            </div>

            <img
              src="./images/ai-skills-fest-2026.png"
              alt="Microsoft AI Skills Fest 2026"
              className="credential-modal-img"
            />

            <h3 className="credential-modal-title">Microsoft AI Skills Fest 2026</h3>
            <p className="credential-modal-meta">
              Jhonny Coello · Microsoft · {locale === 'es' ? 'Octubre 2026' : 'October 2026'}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="./images/ai-skills-fest-2026.png"
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn--orange pill-btn--compact"
              >
                <span>{copy.openFullImage}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      <SectionNotch fill="#FAF5EB" position="bottom" />
    </section>
  );
}
