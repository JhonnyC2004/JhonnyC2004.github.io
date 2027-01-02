import { ArrowLeft, Download, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PROFILE, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

export type NavSectionId = 'about' | 'skills' | 'journey' | 'education' | 'projects' | 'contact';

interface HeaderProps {
  locale: Locale;
  onToggleLocale: () => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  activeSection: NavSectionId | null;
  onNavigateSection: (sectionId: NavSectionId) => void;
  onScrollTop: () => void;
  projectAccent?: string;
  onBackHome?: () => void;
}

const NAV_ORDER: NavSectionId[] = ['about', 'skills', 'journey', 'education', 'projects', 'contact'];

export function Header({
  locale,
  onToggleLocale,
  audioPlaying,
  onToggleAudio,
  activeSection,
  onNavigateSection,
  onScrollTop,
  projectAccent,
  onBackHome,
}: HeaderProps) {
  const copy = UI_COPY[locale].nav;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Partial<Record<NavSectionId, HTMLButtonElement | null>>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  useLayoutEffect(() => {
    if (!activeSection || onBackHome) {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const navEl = navRef.current;
    const activeEl = btnRefs.current[activeSection];
    if (!navEl || !activeEl) return;

    const navRect = navEl.getBoundingClientRect();
    const btnRect = activeEl.getBoundingClientRect();
    setIndicator({
      left: btnRect.left - navRect.left,
      width: btnRect.width,
      opacity: 1,
    });
  }, [activeSection, locale, onBackHome]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleMobileLink = (id: NavSectionId) => {
    setDrawerOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header-inner">
          {onBackHome ? (
            <button
              type="button"
              className="project-back-btn"
              style={{ backgroundColor: projectAccent ?? 'var(--accent-royal)' }}
              onClick={onBackHome}
              aria-label={copy.backHome}
              title={copy.backHome}
            >
              <ArrowLeft size={20} />
            </button>
          ) : (
            <button
              type="button"
              className="brand-mark-btn"
              onClick={onScrollTop}
              aria-label={copy.backToTop}
              title={PROFILE.fullName}
            >
              <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect x="6" y="6" width="23" height="23" rx="7" fill="#F5F5F4" />
                <path d="M14.5 9.8c-.7 1 .7 1.6 0 2.5M18 9.8c-.7 1 .7 1.6 0 2.5" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M11.2 14.5h10v4.8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-4.8Z" fill="#1C1917" />
                <path d="M21.2 15.8h1.5a2 2 0 1 1 0 4h-1.5" stroke="#1C1917" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="11.2" y1="25.4" x2="21.4" y2="25.4" stroke="#1C1917" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M55 12.5A11.5 11.5 0 1 0 55 22.5" stroke="#D97706" strokeWidth="7.5" strokeLinecap="round" />
                <path d="M6 46.5A11.5 11.5 0 0 0 29 46.5V35H19v11.5a1.5 1.5 0 0 1-3 0" fill="#38BDF8" />
                <rect x="35" y="35" width="23" height="23" rx="7" fill="#F5F5F4" fillOpacity="0.35" />
                <path d="M42.2 42.6 38.4 46.5l3.8 3.9" stroke="#F5F5F4" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M50.8 42.6 54.6 46.5l-3.8 3.9" stroke="#F5F5F4" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M48 41.2 45 51.8" stroke="#D97706" strokeWidth="2.3" strokeLinecap="round" />
              </svg>
            </button>
          )}

          {!onBackHome && (
            <nav className="header-nav-pill" aria-label="Navegación principal" ref={navRef}>
              <span
                className="header-nav-indicator"
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.opacity,
                }}
                aria-hidden="true"
              />
              {NAV_ORDER.map((id) => (
                <button
                  key={id}
                  ref={(node) => {
                    btnRefs.current[id] = node;
                  }}
                  type="button"
                  className={`header-nav-item ${activeSection === id ? 'is-active' : ''}`}
                  onClick={() => onNavigateSection(id)}
                >
                  {copy[id]}
                </button>
              ))}
            </nav>
          )}

          <div className="header-actions">
            <a
              href={PROFILE.cvUrls[locale]}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--orange pill-btn--compact"
            >
              <Download size={14} />
              <span>{copy.downloadCv}</span>
            </a>

            <button
              type="button"
              className="lang-toggle-btn"
              onClick={onToggleLocale}
              aria-label={locale === 'es' ? 'Switch to English' : 'Cambiar a Español'}
            >
              {locale === 'es' ? 'EN' : 'ES'}
            </button>

            <button
              type="button"
              className={`audio-toggle-btn ${audioPlaying ? 'is-playing' : ''}`}
              onClick={onToggleAudio}
              aria-label={audioPlaying ? copy.muteMusic : copy.enableMusic}
              aria-pressed={audioPlaying}
              title={audioPlaying ? copy.muteMusic : copy.enableMusic}
            >
              {audioPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            {!onBackHome && (
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setDrawerOpen(true)}
                aria-label={copy.openMenu}
              >
                <Menu size={20} />
              </button>
            )}
          </div>
        </div>
      </header>

      {drawerOpen && !onBackHome && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 18, fontWeight: 900 }}>{PROFILE.fullName}</strong>
                <button
                  type="button"
                  className="mobile-menu-btn"
                  style={{ display: 'inline-flex' }}
                  onClick={() => setDrawerOpen(false)}
                  aria-label={copy.closeMenu}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mobile-drawer-nav">
                {NAV_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`mobile-drawer-link ${activeSection === id ? 'is-active' : ''}`}
                    onClick={() => handleMobileLink(id)}
                  >
                    {copy[id]}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                className="lang-toggle-btn"
                style={{ width: '100%' }}
                onClick={() => {
                  onToggleLocale();
                  setDrawerOpen(false);
                }}
              >
                {locale === 'es' ? 'ENGLISH (EN)' : 'ESPAÑOL (ES)'}
              </button>
              <a
                href={PROFILE.cvUrls[locale]}
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn--orange"
                style={{ width: '100%' }}
              >
                <Download size={15} />
                <span>{copy.downloadCv}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
