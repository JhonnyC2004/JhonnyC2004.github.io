import { CheckCircle2, GraduationCap } from 'lucide-react';
import { SectionNotch } from '../components/SectionNotch';
import { EDUCATION, EXPERIENCES, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface JourneySectionProps {
  locale: Locale;
}

export function JourneySection({ locale }: JourneySectionProps) {
  const copy = UI_COPY[locale].journey;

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
          <div style={{ display: 'grid', gap: 20 }}>
            {EDUCATION.map((edu) => (
              <article key={edu.id} className="timeline-card reveal-item">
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
              </article>
            ))}
          </div>
        </div>
      </div>
      <SectionNotch fill="#FAF5EB" position="bottom" />
    </section>
  );
}
