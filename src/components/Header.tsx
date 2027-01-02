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
              <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect width="64" height="64" rx="16" fill="#1C1917" />
                <rect x="8" y="8" width="21.5" height="21.5" rx="6" fill="#FAF5EB" />
                <path d="M16 11.4v2.1M20 11.4v2.1" stroke="#FF8000" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M12.5 16h10.2v5.4a4.2 4.2 0 0 1-4.2 4.2h-1.8a4.2 4.2 0 0 1-4.2-4.2V16Z" fill="#1C1917" />
                <path d="M22.7 17.4h1.6a2.1 2.1 0 1 1 0 4.2h-1.6" stroke="#1C1917" strokeWidth="1.9" strokeLinecap="round" />
                <path d="M53.5 13.8A9.8 9.8 0 1 0 53.5 23.7" stroke="#FF8000" strokeWidth="6.4" strokeLinecap="round" />
                <path d="M8.5 45.5a10.2 10.2 0 0 0 20.4 0V35.2h-6.6v10.3a3.6 3.6 0 0 1-7.2 0H8.5Z" fill="#38BDF8" />
                <rect x="34.5" y="34.5" width="21.5" height="21.5" rx="6" fill="#57534E" />
                <path d="M41.3 41.8 37.8 45.25l3.5 3.45" stroke="#FAF5EB" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M49.2 41.8 52.7 45.25l-3.5 3.45" stroke="#FAF5EB" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M46.6 40.6 43.9 49.9" stroke="#FF8000" strokeWidth="2.1" strokeLinecap="round" />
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
