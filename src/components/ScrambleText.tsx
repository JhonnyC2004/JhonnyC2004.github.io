import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+';

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: string | number | boolean;
}

export function ScrambleText({ text, className, trigger }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;

    let frameId = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const totalFrames = Math.max(18, text.length * 2);
      let frame = 0;

      const step = () => {
        frame += 1;
        const revealCount = Math.floor((frame / totalFrames) * text.length);
        let out = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '·' || ch === '&' || i < revealCount) {
            out += ch;
          } else {
            out += GLYPHS[(i * 7 + frame * 3) % GLYPHS.length];
          }
        }
        setDisplay(out);
        if (frame < totalFrames) {
          frameId = window.requestAnimationFrame(step);
        } else {
          setDisplay(text);
        }
      };

      frameId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [text, trigger]);

  return (
    <span ref={elRef} className={className}>
      {display}
    </span>
  );
}
