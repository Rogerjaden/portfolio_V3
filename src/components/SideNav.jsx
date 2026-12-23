import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { NAV_ITEMS } from '../data/portfolio';

const TOTAL = NAV_ITEMS.length;

function NavTick({ index, id, label, position, light }) {
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(position, (pos) => Math.abs(index - pos));
  const baseWidth = useTransform(distance, [0, 1, 2, 3], [28, 16, 8, 6]);
  const hoverWidth = useTransform(distance, [0, 1, 2, 3], [28, 24, 20, 18]);
  const widthTarget = useTransform(distance, () =>
    hovered ? hoverWidth.get() : baseWidth.get()
  );

  const baseOpacity = useTransform(distance, [0, 1, 2, 4], [1, 0.5, 0.25, 0.12]);
  const opacityTarget = useTransform(distance, () =>
    hovered ? Math.max(baseOpacity.get(), 0.7) : baseOpacity.get()
  );

  const labelOpacityTarget = useTransform(distance, (d) =>
    d < 0.6 || hovered ? 1 : 0
  );

  const width = useSpring(widthTarget, { stiffness: 200, damping: 30 });
  const opacity = useSpring(opacityTarget, { stiffness: 200, damping: 30 });
  const labelOpacity = useSpring(labelOpacityTarget, { stiffness: 300, damping: 30 });

  return (
    <motion.a
      href={`#${id}`}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.04 * index }}
      className="flex cursor-pointer items-center gap-3"
      style={{ opacity }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.span
        style={{ opacity: labelOpacity }}
        className="text-[9px] font-bold uppercase tracking-[0.2em]"
      >
        <span
          className="transition-colors duration-300"
          style={{ color: light ? '#f5f0eb' : '#000' }}
        >
          {label}
        </span>
      </motion.span>
      <motion.div
        style={{ width, height: 1.5 }}
        className="rounded-full transition-colors duration-300"
        animate={{ backgroundColor: light ? '#f5f0eb' : '#000' }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
}

export default function SideNav() {
  const rawPosition = useMotionValue(0);
  const smoothPosition = useSpring(rawPosition, { stiffness: 120, damping: 25 });
  const [light, setLight] = useState(false);
  const containerRef = useRef(null);
  const rafRef = useRef(0);
  const lightRef = useRef(false);

  const detectContrast = useCallback(() => {
    if (!containerRef.current) return;
    const navRect = containerRef.current.getBoundingClientRect();
    const midY = navRect.top + navRect.height / 2;
    const darkNodes = Array.from(
      document.querySelectorAll("[class*='bg-black'], [data-dark-bg]")
    );

    let overlappingDark = false;
    for (const node of darkNodes) {
      const rect = node.getBoundingClientRect();
      if (
        rect.width === 0 ||
        rect.height === 0 ||
        rect.top >= midY ||
        rect.bottom <= midY ||
        rect.right < navRect.left ||
        rect.left > navRect.right
      ) {
        continue;
      }
      if (parseFloat(getComputedStyle(node).opacity) < 0.3) continue;

      let clipped = false;
      let parent = node.parentElement;
      while (parent && parent !== document.body) {
        if (getComputedStyle(parent).overflow === 'hidden') {
          const pRect = parent.getBoundingClientRect();
          const visTop = Math.max(rect.top, pRect.top);
          const visBottom = Math.min(rect.bottom, pRect.bottom);
          if (visTop > midY || visBottom < midY) {
            clipped = true;
            break;
          }
        }
        parent = parent.parentElement;
      }
      if (clipped) continue;
      overlappingDark = true;
      break;
    }

    if (overlappingDark !== lightRef.current) {
      lightRef.current = overlappingDark;
      setLight(overlappingDark);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loop = () => {
      if (!active) return;
      detectContrast();
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [detectContrast]);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      rawPosition.set((scrollable > 0 ? scrollY / scrollable : 0) * (TOTAL - 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [rawPosition]);

  return (
    <div
      ref={containerRef}
      className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-[10px] md:flex"
      aria-label="Section navigation"
    >
      {NAV_ITEMS.map((item, index) => (
        <NavTick
          key={item.id}
          index={index}
          id={item.id}
          label={item.label}
          position={smoothPosition}
          light={light}
        />
      ))}
    </div>
  );
}
