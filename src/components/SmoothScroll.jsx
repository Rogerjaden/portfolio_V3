import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleClick = (event) => {
      const link = event.target.closest("a[href^='#']");
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: 0 });
      }
    };

    const handleStop = () => lenis.stop();
    const handleStart = () => lenis.start();

    document.addEventListener('click', handleClick);
    document.addEventListener('lenis:stop', handleStop);
    document.addEventListener('lenis:start', handleStart);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleClick);
      document.removeEventListener('lenis:stop', handleStop);
      document.removeEventListener('lenis:start', handleStart);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
