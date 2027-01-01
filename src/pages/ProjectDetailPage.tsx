import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { ProjectMockup } from '../components/ProjectMockup';
import { PROJECTS, UI_COPY } from '../data/portfolio';
import type { Locale, ProjectItem } from '../types/portfolio';

interface ProjectDetailPageProps {
  project: ProjectItem;
  locale: Locale;
  onSelectProject: (slug: string) => void;
  onBackHome: () => void;
}

export function ProjectDetailPage({
  project,
  locale,
  onSelectProject,
  onBackHome,
}: ProjectDetailPageProps) {
  const copy = UI_COPY[locale].projects;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <main className="project-detail-page">
      <section className="project-detail-hero">
        <div className="container project-detail-hero-grid">
          <div>
            <p className="project-index" style={{ color: project.accentColor }}>
              {project.index} · {copy.projectLabel}
            </p>
            <h1 className="project-detail-title">{project.title[locale]}</h1>

            <div className="stack-pills">
              {project.stack.map((tech) => (
                <span
                  key={tech.name}
                  className="stack-pill"
                  style={
                    tech.highlight
                      ? { backgroundColor: tech.highlight, color: '#ffffff' }
                      : undefined
                  }
                >
                  {tech.name}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {project.externalUrl && project.externalLabel && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                  style={{
                    backgroundColor: project.accentColor,
                    color: '#ffffff',
                  }}
                >
                  <span>{project.externalLabel[locale]}</span>
                  <ExternalLink size={14} />
                </a>
              )}
              <button type="button" className="pill-btn pill-btn--outline" onClick={onBackHome}>
                <span>{copy.backAll}</span>
              </button>
            </div>
          </div>

          <div>
            <p className="project-detail-overview">{project.overview[locale]}</p>
            {project.disclaimer && (
              <p
                className="project-detail-disclaimer"
                style={{ borderLeftColor: project.accentColor }}
              >
                {project.disclaimer[locale]}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="case-body-surface">
        <div className="container">
          <div className="case-intro-grid">
            <div>
              <h2 className="case-headline">{project.caseHeadline[locale]}</h2>
              <p className="case-summary">{project.caseSummary[locale]}</p>
            </div>

            <div className="kpi-grid">
              {project.kpis.map((kpi) => (
                <article key={kpi.value.es} className="kpi-card">
                  <p className="kpi-value" style={{ color: project.accentColor }}>
                    {kpi.value[locale]}
                  </p>
                  <p className="kpi-label">{kpi.label[locale]}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="stages-grid">
            {project.stages.map((stage) => (
              <article
                key={stage.index}
                className="stage-col"
                style={{ borderTopColor: project.accentColor }}
              >
                <h3 className="stage-title">
                  {stage.index} {stage.title[locale]}
                </h3>
                <p className="stage-body">{stage.body[locale]}</p>
              </article>
            ))}
          </div>

          <div className="case-centered-block">
            <h3>{copy.myRoleTitle}</h3>
            <p>{project.myRole[locale]}</p>
          </div>

          <div className="case-centered-block">
            <h3>{copy.achievementsTitle}</h3>
            <ul className="achievements-list">
              {project.achievements[locale].map((item) => (
                <li key={item}>
                  <CheckCircle2
                    size={18}
                    style={{ color: project.accentColor, flexShrink: 0, marginTop: 2 }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="showcase-frame">
            <ProjectMockup variant={project.mockupVariant} />
            <span className="showcase-tag">{project.badgeTag}</span>
          </div>

          <button
            type="button"
            className="next-project-card"
            onClick={() => onSelectProject(nextProject.slug)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div className="next-project-thumb">
                <ProjectMockup variant={nextProject.mockupVariant} />
              </div>
              <div>
                <p
                  style={{
                    margin: '0 0 4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {copy.nextProject}
                </p>
                <strong style={{ fontSize: 22, fontWeight: 900, color: 'var(--ink-primary)' }}>
                  {nextProject.title[locale]}
                </strong>
              </div>
            </div>
            <ArrowRight size={22} style={{ color: nextProject.accentColor, flexShrink: 0 }} />
          </button>
        </div>
      </section>
    </main>
  );
}
