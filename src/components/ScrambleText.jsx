import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';

export default function ScrambleText({ text, className = '' }) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);
  const stepRef = useRef(0);

  const scramble = useCallback(() => {
    stepRef.current = 0;
    cancelAnimationFrame(frameRef.current);

    const totalSteps = 3 * text.length;
    let lastTime = 0;

    const tick = (now) => {
      if (now - lastTime < 50) {
        frameRef.current = requestAnimationFrame(tick);
        return;
      }
      lastTime = now;
      stepRef.current += 1;

      const settledCount = Math.floor(stepRef.current / 3);
      setDisplay(
        text
          .split('')
          .map((ch, idx) =>
            ch === ' '
              ? ' '
              : idx < settledCount
                ? text[idx]
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      );

      if (stepRef.current < totalSteps) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    scramble();
    return () => cancelAnimationFrame(frameRef.current);
  }, [scramble]);

  return (
    <span className={className} onMouseEnter={scramble}>
      {display}
    </span>
  );
}
