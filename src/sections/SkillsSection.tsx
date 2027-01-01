import { SkillIcon } from '../components/SkillIcon';
import { SKILL_CATEGORIES, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const copy = UI_COPY[locale].skills;

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header-split">
          <h2 className="section-heading">{copy.title}</h2>
          <p className="section-lead">{copy.subtitle}</p>
        </div>

        <div className="skills-accent-bar" aria-hidden="true">
          <div className="skills-accent-fill" />
        </div>

        <div>
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.id} className="skill-row reveal-item">
              <h3 className="skill-row-title">{category.title[locale]}</h3>
              <div className="skill-grid">
                {category.items.map((item) => (
                  <div key={item.name} className="skill-chip">
                    <SkillIcon icon={item.icon} />
                    <span className="skill-chip-label">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
