import { useEffect, useRef } from 'react';

export default function FilmGrain() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const imageData = ctx.createImageData(512, 512);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const value = (Math.random() * 255) | 0;
      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
      data[i + 3] = 255;
    }
    ctx.putImageData(imageData, 0, 0);

    el.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`;
    el.style.backgroundRepeat = 'repeat';
    el.style.backgroundSize = '512px 512px';

    let rafId = 0;
    let lastTime = 0;
    let paused = false;
    const frameInterval = 1000 / 12;

    const animate = (time) => {
      if (paused) return;
      rafId = requestAnimationFrame(animate);
      if (time - lastTime < frameInterval) return;
      lastTime = time;
      el.style.backgroundPosition = `${(Math.random() * 512) | 0}px ${(Math.random() * 512) | 0}px`;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        paused = true;
        cancelAnimationFrame(rafId);
      } else {
        paused = false;
        rafId = requestAnimationFrame(animate);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-50 h-screen w-screen opacity-[0.035]"
      aria-hidden="true"
    />
  );
}
