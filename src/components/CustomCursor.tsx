import { useEffect, useRef } from 'react';

/**
 * Subtle desktop-only circular cursor inspired by the reference portfolio.
 * Automatically disabled on touch/coarse-pointer devices.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let hovering = false;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        curX = targetX;
        curY = targetY;
        ring.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, select, textarea, [data-interactive-3d="true"]'),
      );
      if (interactive !== hovering) {
        hovering = interactive;
        ring.classList.toggle('is-hovering', hovering);
      }

      const onDark = Boolean(target?.closest('.intro-cobalt-curtain, .intro-hud-overlay, .contact-card'));
      ring.classList.toggle('is-light', onDark);
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      ring.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />;
}
