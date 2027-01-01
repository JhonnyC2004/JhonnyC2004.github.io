import { ArrowUp } from 'lucide-react';
import { UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface FooterProps {
  locale: Locale;
  onToggleLocale: () => void;
  onScrollTop: () => void;
}

export function Footer({ locale, onToggleLocale, onScrollTop }: FooterProps) {
  const copy = UI_COPY[locale].footer;
  const navCopy = UI_COPY[locale].nav;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-bar">
          <button
            type="button"
            className="footer-back-top"
            onClick={onScrollTop}
            aria-label={navCopy.backToTop}
            title={navCopy.backToTop}
          >
            <ArrowUp size={20} />
          </button>

          <div className="footer-lang-wrap">
            <button type="button" className="lang-toggle-btn" onClick={onToggleLocale}>
              {locale === 'es' ? 'EN' : 'ES'}
            </button>
          </div>
        </div>

        <div className="footer-credits">
          <p style={{ margin: 0 }}>
            {copy.inspirationPrefix}{' '}
            <a href="https://david-hckh.com/" target="_blank" rel="noreferrer">
              David Heckhoff
            </a>
            . {copy.adaptationText}
          </p>
          <p className="footer-quote" style={{ margin: 0 }}>
            {copy.quote}
          </p>
          <p className="footer-copyright" style={{ margin: 0 }}>
            {copy.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
