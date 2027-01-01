import { useEffect, useRef, useState } from 'react';
import { ScrambleText } from '../components/ScrambleText';
import { SectionNotch } from '../components/SectionNotch';
import { ThreeStage } from '../components/ThreeStage';
import { PROFILE, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface AboutHologramSectionProps {
  locale: Locale;
}

export function AboutHologramSection({ locale }: AboutHologramSectionProps) {
  const copy = UI_COPY[locale].about;
  const spacerRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef<number>(0.18);
  const [scanPercent, setScanPercent] = useState(18);
  const [hudStage, setHudStage] = useState(1);

  useEffect(() => {
    const updateProgress = () => {
      const el = spacerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0.05, Math.min(1, raw));
      scrollProgressRef.current = clamped;

      const pct = Math.round(clamped * 100);
      setScanPercent((prev) => (prev === pct ? prev : pct));

      const stage = clamped > 0.55 ? 3 : clamped > 0.25 ? 2 : 1;
      setHudStage((prev) => (prev === stage ? prev : stage));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const paddedCounter = String(scanPercent).padStart(3, '0');

  return (
    <section id="about" ref={spacerRef} className="about-spacer">
      <div className="about-sticky">
        <div className="about-canvas-layer">
          <ThreeStage variant="hologram" scrollProgressRef={scrollProgressRef} />
        </div>

        <div className="about-hud-layer">
          <div className="hud-left-col">
            <article
              className="hud-card"
              style={{
                opacity: hudStage >= 1 ? 1 : 0.35,
                transform: hudStage >= 1 ? 'translateY(0)' : 'translateY(14px)',
              }}
            >
              <p className="hud-eyebrow">
                <ScrambleText text={copy.badge} trigger={locale} />
              </p>
              <h2 className="hud-name">{PROFILE.fullName}</h2>
              <p className="hud-location">{PROFILE.locationShort}</p>
            </article>

            <article
              className="hud-card"
              style={{
                opacity: hudStage >= 2 ? 1 : 0.55,
                transform: hudStage >= 2 ? 'translateY(0)' : 'translateY(14px)',
              }}
            >
              <p className="hud-eyebrow">{copy.scanLabel}</p>
              <p className="hud-mission">{copy.mission}</p>
              <p className="hud-quote">&gt;_ {copy.quote}</p>
            </article>
          </div>

          <div className="hud-center-col">
            <div className="hud-pedestal-readout" aria-label={`Progreso de escaneo ${scanPercent}%`}>
              <span className="hud-counter">{paddedCounter}</span>
              <div className="hud-progress-track">
                <div className="hud-progress-fill" style={{ width: `${scanPercent}%` }} />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.75)',
                }}
              >
                SCAN
              </span>
            </div>
          </div>

          <article
            className="hud-card"
            style={{
              opacity: hudStage >= 2 ? 1 : 0.65,
              transform: hudStage >= 2 ? 'translateY(0)' : 'translateY(14px)',
            }}
          >
            <p className="hud-eyebrow">
              <ScrambleText text={copy.pillarsTitle} trigger={locale} />
            </p>
            <ul className="hud-pillars">
              {copy.pillars.map((pillar) => (
                <li key={pillar}>
                  <span className="hud-pillar-dot" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      <SectionNotch fill="#FAF5EB" position="bottom" />
    </section>
  );
}
