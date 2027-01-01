import { ArrowDownRight, Download } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ScrambleText } from '../components/ScrambleText';
import { SectionNotch } from '../components/SectionNotch';
import { ThreeStage } from '../components/ThreeStage';
import { PROFILE, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface HeroSectionProps {
  locale: Locale;
  onViewProjects: () => void;
}

export function HeroSection({ locale, onViewProjects }: HeroSectionProps) {
  const copy = UI_COPY[locale].hero;
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const node = copyRef.current;
      if (!node) return;
      const ratio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      node.style.transform = `translateY(${ratio * 24}px) rotate(${ratio * 2.5}deg)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy" ref={copyRef}>
          <p className="hero-eyebrow">{copy.eyebrow}</p>
          <h1 className="hero-title">
            {PROFILE.firstName}
            <br />
            {PROFILE.lastName}
          </h1>

          <div className="hero-badge-wrap">
            <span className="tilted-badge">
              <ScrambleText text={copy.badge} trigger={locale} />
            </span>
          </div>

          <p className="hero-summary">{copy.summary}</p>

          <ul className="hero-highlights">
            {copy.highlights.map((item) => (
              <li key={item}>
                <span className="hero-dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="hero-ctas">
            <button type="button" className="pill-btn pill-btn--orange" onClick={onViewProjects}>
              <span>{copy.primaryCta}</span>
              <ArrowDownRight size={16} />
            </button>

            <a
              href={PROFILE.cvUrls[locale]}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--outline"
            >
              <Download size={15} />
              <span>{copy.secondaryCta}</span>
            </a>
          </div>
        </div>

        <div className="hero-stage-wrap">
          <ThreeStage variant="hero" />
        </div>
      </div>

      <span className="hero-scroll-hint">{copy.scrollHint}</span>
      <SectionNotch fill="#002070" position="bottom" />
    </section>
  );
}
