import { useEffect, useRef } from 'react';
import { SkillIcon } from '../components/SkillIcon';
import { SKILL_CATEGORIES, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const copy = UI_COPY[locale].skills;
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateBar = () => {
      const section = sectionRef.current;
      const fill = progressFillRef.current;
      if (!section || !fill) return;
      const rect = section.getBoundingClientRect();
      const total = Math.max(section.offsetHeight - window.innerHeight * 0.35, 1);
      const passed = window.innerHeight * 0.65 - rect.top;
      const ratio = Math.max(0.12, Math.min(1, passed / total));
      fill.style.transform = `scaleX(${ratio})`;
    };

    updateBar();
    window.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    return () => {
      window.removeEventListener('scroll', updateBar);
      window.removeEventListener('resize', updateBar);
    };
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="skills-section">
      <div className="container">
        <div className="section-header-split">
          <h2 className="section-heading">{copy.title}</h2>
          <p className="section-lead">{copy.subtitle}</p>
        </div>

        <div className="skills-accent-bar" aria-hidden="true">
          <div ref={progressFillRef} className="skills-accent-fill" />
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
