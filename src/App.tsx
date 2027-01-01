import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ambientAudio } from './audio/ambientAudio';
import { CustomCursor } from './components/CustomCursor';
import { Header, type NavSectionId } from './components/Header';
import { PROJECTS } from './data/portfolio';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';
import { IntroFlowSection } from './sections/IntroFlowSection';
import { JourneySection } from './sections/JourneySection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import type { Locale } from './types/portfolio';

gsap.registerPlugin(ScrollTrigger);

const TRACKED_SECTIONS: NavSectionId[] = [
  'about',
  'skills',
  'journey',
  'education',
  'projects',
  'contact',
];

function getSlugFromLocation(): string | null {
  const hashMatch = window.location.hash.match(/^#\/project\/([a-z0-9-]+)$/i);
  if (hashMatch) return hashMatch[1];

  const pathMatch = window.location.pathname.match(/\/project\/([a-z0-9-]+)\/?$/i);
  if (pathMatch) return pathMatch[1];

  return null;
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = window.localStorage.getItem('portfolio_locale');
    return saved === 'en' ? 'en' : 'es';
  });
  const [projectSlug, setProjectSlug] = useState<string | null>(() => getSlugFromLocation());
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(() => ambientAudio.isPlaying());
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => ambientAudio.subscribe(setAudioPlaying), []);

  const handleToggleAudio = useCallback(() => {
    ambientAudio.toggle();
  }, []);

  const activeProject = useMemo(
    () => (projectSlug ? PROJECTS.find((p) => p.slug === projectSlug) ?? null : null),
    [projectSlug],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem('portfolio_locale', locale);
  }, [locale]);

  useEffect(() => {
    const onRouteChange = () => {
      setProjectSlug(getSlugFromLocation());
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  // Smooth scrolling with Lenis synchronized to GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll-reveal choreography, project mockup parallax & active nav tracking
  useEffect(() => {
    if (activeProject) {
      setActiveSection(null);
      window.scrollTo({ top: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-item').forEach((item) => {
        gsap.fromTo(
          item,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.project-thumb-wrap').forEach((thumb) => {
        gsap.fromTo(
          thumb,
          { y: 18, scale: 0.96 },
          {
            y: -10,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: thumb,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );
      });
    });

    const detectActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.42;
      const aboutAnchor = document.getElementById('about');
      const aboutTop = aboutAnchor
        ? aboutAnchor.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35
        : window.innerHeight * 1.1;

      if (window.scrollY < aboutTop) {
        setActiveSection(null);
        return;
      }

      let found: NavSectionId | null = 'about';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (marker >= top) {
          found = id;
        }
      }
      setActiveSection(found);
    };

    detectActiveSection();
    window.addEventListener('scroll', detectActiveSection, { passive: true });
    window.addEventListener('resize', detectActiveSection);

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', detectActiveSection);
      window.removeEventListener('resize', detectActiveSection);
    };
  }, [activeProject]);

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.05 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateSection = useCallback((sectionId: NavSectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        offset: sectionId === 'about' ? 0 : -40,
        duration: 1.15,
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectProject = useCallback((slug: string) => {
    window.location.hash = `#/project/${slug}`;
    setProjectSlug(slug);
    window.scrollTo({ top: 0 });
  }, []);

  const handleBackHome = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname);
    }
    setProjectSlug(null);
    window.setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  return (
    <>
      <CustomCursor />

      <Header
        locale={locale}
        onToggleLocale={handleToggleLocale}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onScrollTop={handleScrollTop}
        projectAccent={activeProject?.accentColor}
        onBackHome={activeProject ? handleBackHome : undefined}
      />

      {activeProject ? (
        <ProjectDetailPage
          project={activeProject}
          locale={locale}
          onSelectProject={handleSelectProject}
          onBackHome={handleBackHome}
        />
      ) : (
        <main>
          <IntroFlowSection
            locale={locale}
            audioPlaying={audioPlaying}
            onToggleAudio={handleToggleAudio}
            onViewProjects={() => handleNavigateSection('projects')}
          />
          <SkillsSection locale={locale} />
          <JourneySection locale={locale} />
          <ProjectsSection locale={locale} onSelectProject={handleSelectProject} />
          <ContactSection locale={locale} />
        </main>
      )}

      <Footer
        locale={locale}
        onToggleLocale={handleToggleLocale}
        onScrollTop={handleScrollTop}
      />
    </>
  );
}

export default App;
