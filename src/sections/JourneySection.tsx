import { Award, CheckCircle2, ChevronDown, ChevronUp, ExternalLink, GraduationCap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SectionNotch } from '../components/SectionNotch';
import { CERTIFICATES, EDUCATION, EXPERIENCES, UI_COPY } from '../data/portfolio';
import type { CertificateCategory, Locale } from '../types/portfolio';

interface JourneySectionProps {
  locale: Locale;
}

type CertFilter = 'all' | 'bootcamps' | CertificateCategory;

function UniversidadGuayaquilCrest() {
  return (
    <div className="edu-logo-badge" title="Universidad de Guayaquil" aria-label="Logo Universidad de Guayaquil">
      <svg viewBox="0 0 64 64" width="54" height="54" fill="none" role="img" aria-hidden="true">
        {/* Official UG institutional colors: Deep Navy #183E6F, Process Sky Blue #16B8DD, Gold #D9A441 */}
        <path
          d="M11 8h42v25c0 13.8-9.2 21.8-21 26.2C20.2 54.8 11 46.8 11 33V8Z"
          fill="#183E6F"
          stroke="#D9A441"
          strokeWidth="2.4"
        />
        <path
          d="M15 12h34v20.5c0 10.8-6.9 17.5-17 21.4-10.1-3.9-17-10.6-17-21.4V12Z"
          fill="#183E6F"
          stroke="#16B8DD"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        {/* Diagonal sky-blue institutional sash */}
        <path d="M15 12h34v9H15z" fill="#16B8DD" fillOpacity="0.22" />
        {/* Torch / knowledge spark */}
        <path d="M32 14.5c2 2.1 2.2 4.3 0 6.2-2.2-1.9-2-4.1 0-6.2Z" fill="#D9A441" />
        {/* Bold UG Monogram */}
        <text
          x="32"
          y="37.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontSize="18.5"
          fontWeight="700"
          letterSpacing="0.5"
        >
          UG
        </text>
        {/* Open book line & foundation year 1867 */}
        <path
          d="M21 43.5c3.8-1.4 7.5-1.1 11 .8 3.5-1.9 7.2-2.2 11-.8"
          stroke="#16B8DD"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="32"
          y="50.5"
          textAnchor="middle"
          fill="#D9A441"
          fontFamily="monospace"
          fontSize="7.2"
          fontWeight="700"
          letterSpacing="0.8"
        >
          1867
        </text>
      </svg>
    </div>
  );
}

export function JourneySection({ locale }: JourneySectionProps) {
  const copy = UI_COPY[locale].journey;
  const [certFilter, setCertFilter] = useState<CertFilter>('all');
  const [showAll, setShowAll] = useState(false);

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

  const filteredCerts = useMemo(() => {
    if (certFilter === 'all') return CERTIFICATES;
    if (certFilter === 'bootcamps') return CERTIFICATES.filter((c) => c.isBootcamp);
    return CERTIFICATES.filter((c) => c.category === certFilter);
  }, [certFilter]);

  const visibleCerts =
    certFilter === 'all' && !showAll ? filteredCerts.slice(0, 8) : filteredCerts;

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
            </article>
          ))}
        </div>

        <div id="education" style={{ scrollMarginTop: '110px' }}>
          <h3 className="subsection-title">{copy.educationTitle}</h3>
          <div style={{ display: 'grid', gap: 20, marginBottom: 56 }}>
            {EDUCATION.map((edu) => (
              <article key={edu.id} className="timeline-card edu-card reveal-item">
                <div className="edu-card-layout">
                  <UniversidadGuayaquilCrest />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="timeline-card-top">
                      <div className="timeline-org-wrap">
                        <h4 className="timeline-org">{edu.degree[locale]}</h4>
                      </div>
                      <span className="date-pill">{edu.period[locale]}</span>
                    </div>

                    <div className="timeline-meta" style={{ marginBottom: 16 }}>
                      <span className="timeline-role">{edu.institution}</span>
                      <span className="timeline-location">· {edu.location}</span>
                    </div>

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
                    <span className="cert-issuer">{cert.issuer}</span>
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

            {certFilter === 'all' && CERTIFICATES.length > 8 && (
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
      <SectionNotch fill="#FAF5EB" position="bottom" />
    </section>
  );
}
