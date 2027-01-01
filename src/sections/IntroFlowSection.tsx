import { ArrowDownRight, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ScrambleText } from '../components/ScrambleText';
import { SectionNotch } from '../components/SectionNotch';
import { ThreeStage } from '../components/ThreeStage';
import { PROFILE, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface IntroFlowSectionProps {
  locale: Locale;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  onViewProjects: () => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function IntroFlowSection({
  locale,
  audioPlaying,
  onToggleAudio,
  onViewProjects,
}: IntroFlowSectionProps) {
  const heroCopy = UI_COPY[locale].hero;
  const aboutCopy = UI_COPY[locale].about;

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);

  // DOM refs updated directly in scroll listener for zero-jank 60fps transforms
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLSpanElement | null>(null);
  const cobaltCurtainRef = useRef<HTMLDivElement | null>(null);
  const hudWrapRef = useRef<HTMLDivElement | null>(null);

  const [scanPercent, setScanPercent] = useState(0);
  const [hudStage, setHudStage] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const p = clamp01(-rect.top / scrollable);
      progressRef.current = p;

      // 1. Hero text smoothly tilts, lifts and fades out as user begins scrolling
      const heroOut = smoothstep(0.01, 0.21, p);
      if (heroCopyRef.current) {
        const opacity = 1 - heroOut;
        const translateY = -heroOut * 110;
        const rotateDeg = heroOut * 4.5;
        heroCopyRef.current.style.opacity = String(opacity);
        heroCopyRef.current.style.transform = `translate3d(0, ${translateY}px, 0) rotate(${rotateDeg}deg)`;
        heroCopyRef.current.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
      }

      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(1 - smoothstep(0.0, 0.08, p));
      }

      // 2. Curved deep-cobalt backdrop curtain sweeps upward smoothly from bottom
      const curtainLift = smoothstep(0.1, 0.34, p);
      if (cobaltCurtainRef.current) {
        const yPct = (1 - curtainLift) * 100;
        const topRadius = Math.round((1 - curtainLift) * 72);
        cobaltCurtainRef.current.style.transform = `translate3d(0, ${yPct}%, 0)`;
        cobaltCurtainRef.current.style.borderTopLeftRadius = `${topRadius}px`;
        cobaltCurtainRef.current.style.borderTopRightRadius = `${topRadius}px`;
      }

      // 3. Hologram HUD container enter & clean exit before Skills section glides over
      const hudIn = smoothstep(0.32, 0.42, p);
      const hudOut = smoothstep(0.89, 0.98, p);
      const hudAlpha = hudIn * (1 - hudOut);
      if (hudWrapRef.current) {
        hudWrapRef.current.style.opacity = String(hudAlpha);
        hudWrapRef.current.style.pointerEvents = hudAlpha > 0.2 ? 'auto' : 'none';
      }

      // 4. Scan counter (000 -> 100) & sequential HUD callout stages
      const scanRatio = smoothstep(0.38, 0.84, p);
      const pct = Math.round(scanRatio * 100);
      setScanPercent((prev) => (prev === pct ? prev : pct));

      const stage =
        p >= 0.65 ? 3 : p >= 0.54 ? 2 : p >= 0.43 ? 1 : 0;
      setHudStage((prev) => (prev === stage ? prev : stage));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const paddedCounter = String(scanPercent).padStart(3, '0');

  return (
    <div ref={wrapperRef} className="intro-flow-wrapper">
      {/* Scroll target anchors for Hero (top) and About Hologram (active scan phase) */}
      <div id="hero" className="intro-anchor intro-anchor--hero" aria-hidden="true" />
      <div id="about" className="intro-anchor intro-anchor--about" aria-hidden="true" />

      <div className="intro-sticky">
        {/* Sweeping Cobalt Stage Curtain */}
        <div ref={cobaltCurtainRef} className="intro-cobalt-curtain" aria-hidden="true" />

        {/* Single Persistent Full-Viewport WebGL 3D Canvas */}
        <div className="intro-canvas-layer">
          <ThreeStage
            variant="intro"
            scrollProgressRef={progressRef}
            audioPlaying={audioPlaying}
            onInteractiveClick={(target) => {
              if (target === 'speaker') {
                onToggleAudio();
              }
            }}
          />
        </div>

        {/* Hero Copy Layer (Left Column over Full-Screen 3D Canvas) */}
        <div className="intro-hero-overlay">
          <div className="container">
            <div className="hero-copy intro-hero-copy" ref={heroCopyRef}>
              <p className="hero-eyebrow">{heroCopy.eyebrow}</p>
              <h1 className="hero-title">
                {PROFILE.firstName}
                <br />
                {PROFILE.lastName}
              </h1>

              <div className="hero-badge-wrap">
                <span className="tilted-badge">
                  <ScrambleText text={heroCopy.badge} trigger={locale} />
                </span>
              </div>

              <p className="hero-summary">{heroCopy.summary}</p>

              <ul className="hero-highlights">
                {heroCopy.highlights.map((item) => (
                  <li key={item}>
                    <span className="hero-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="hero-ctas">
                <button
                  type="button"
                  className="pill-btn pill-btn--orange"
                  onClick={onViewProjects}
                >
                  <span>{heroCopy.primaryCta}</span>
                  <ArrowDownRight size={16} />
                </button>

                <a
                  href={PROFILE.cvUrls[locale]}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-btn--outline"
                >
                  <Download size={15} />
                  <span>{heroCopy.secondaryCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <span ref={scrollHintRef} className="hero-scroll-hint">
          {heroCopy.scrollHint}
        </span>

        {/* Hologram HUD Layer with SVG Leader Lines & Sequential Scramble Reveal */}
        <div ref={hudWrapRef} className="intro-hud-overlay" style={{ opacity: 0 }}>
          {/* Decorative Cyan HUD Leader Lines (Desktop) */}
          <svg
            className="hud-leader-svg"
            viewBox="0 0 1200 720"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Top-left box -> character head */}
            <g className={`hud-leader-group ${hudStage >= 1 ? 'is-visible' : ''}`}>
              <polyline points="325,220 455,220 515,268" fill="none" stroke="#00B8FF" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="515" cy="268" r="4" fill="#00B8FF" />
            </g>
            {/* Right box -> character torso */}
            <g className={`hud-leader-group ${hudStage >= 2 ? 'is-visible' : ''}`}>
              <polyline points="880,348 752,348 688,372" fill="none" stroke="#00B8FF" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="688" cy="372" r="4" fill="#00B8FF" />
            </g>
            {/* Bottom-left box -> pedestal */}
            <g className={`hud-leader-group ${hudStage >= 3 ? 'is-visible' : ''}`}>
              <polyline points="325,500 458,500 520,468" fill="none" stroke="#00B8FF" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="520" cy="468" r="4" fill="#00B8FF" />
            </g>
          </svg>

          <div className="about-hud-layer">
            <div className="hud-left-col">
              <article
                className={`hud-card ${hudStage >= 1 ? 'is-revealed' : ''}`}
              >
                <p className="hud-eyebrow">
                  <ScrambleText text={aboutCopy.badge} trigger={`${locale}-${hudStage >= 1}`} />
                </p>
                <h2 className="hud-name">{PROFILE.fullName}</h2>
                <p className="hud-location">{PROFILE.locationShort}</p>
              </article>

              <article
                className={`hud-card ${hudStage >= 3 ? 'is-revealed' : ''}`}
              >
                <p className="hud-eyebrow">
                  <ScrambleText text={aboutCopy.scanLabel} trigger={`${locale}-${hudStage >= 3}`} />
                </p>
                <p className="hud-mission">{aboutCopy.mission}</p>
                <p className="hud-quote">&gt;_ {aboutCopy.quote}</p>
              </article>
            </div>

            <div className="hud-center-col">
              <div
                className="hud-pedestal-readout"
                aria-label={`Progreso de escaneo ${scanPercent}%`}
              >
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

            <article className={`hud-card ${hudStage >= 2 ? 'is-revealed' : ''}`}>
              <p className="hud-eyebrow">
                <ScrambleText text={aboutCopy.pillarsTitle} trigger={`${locale}-${hudStage >= 2}`} />
              </p>
              <ul className="hud-pillars">
                {aboutCopy.pillars.map((pillar) => (
                  <li key={pillar}>
                    <span className="hud-pillar-dot" aria-hidden="true" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>

      {/* Curved Cream SVG Notch Transitioning Smoothly Into Skills */}
      <SectionNotch fill="#FAF5EB" position="bottom" />
    </div>
  );
}
