import { ArrowRight } from 'lucide-react';
import { ProjectMockup } from '../components/ProjectMockup';
import { ScrambleText } from '../components/ScrambleText';
import { PROJECTS, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (slug: string) => void;
}

export function ProjectsSection({ locale, onSelectProject }: ProjectsSectionProps) {
  const copy = UI_COPY[locale].projects;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <header className="projects-header">
          <span className="tilted-badge">
            <ScrambleText text={copy.badge} trigger={locale} />
          </span>
          <h2 className="section-heading">{copy.title}</h2>
          <p className="projects-intro">{copy.subtitle}</p>
        </header>

        <div className="project-list">
          {PROJECTS.map((project) => (
            <button
              key={project.slug}
              type="button"
              className="project-preview-card reveal-item"
              onClick={() => onSelectProject(project.slug)}
            >
              <div className="project-thumb-wrap">
                <ProjectMockup variant={project.mockupVariant} />
              </div>

              <div>
                <p className="project-index">
                  {project.index} · {copy.projectLabel}
                </p>
                <h3 className="project-title">{project.title[locale]}</h3>
                <p className="project-desc">{project.shortDescription[locale]}</p>

                <ul className="project-evidence-list">
                  {project.evidenceLines[locale].map((line) => (
                    <li key={line}>
                      <span
                        className="hero-dot"
                        style={{ backgroundColor: project.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <span className="project-cta-link">
                  <span>{copy.viewProject}</span>
                  <ArrowRight size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
