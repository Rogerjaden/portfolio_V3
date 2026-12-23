import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import ScrambleText from './ScrambleText';
import { MARQUEE_STACK, PROFILE } from '../data/portfolio';

function WordRevealToken({ word, progress, start, end, isLast }) {
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);
  return (
    <motion.span className="inline-block" style={{ opacity, y }}>
      {word}
      {isLast ? '' : '\u00A0'}
    </motion.span>
  );
}

function ScrollWordReveal({ text, className = '', scrollSpan = 0.4 }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', `start ${0.95 - scrollSpan}`],
  });

  if (prefersReduced) {
    return <div className={className}>{text}</div>;
  }

  const words = text.split(' ');
  return (
    <div ref={ref} className={`relative ${className}`}>
      {words.map((word, idx) => (
        <WordRevealToken
          key={`${word}-${idx}`}
          word={word}
          progress={scrollYProgress}
          start={idx / words.length}
          end={(idx + 1) / words.length}
          isLast={idx === words.length - 1}
        />
      ))}
    </div>
  );
}

function ElasticChar({ char, anchor, fontSize, hitRadius, inverted }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 200, damping: 8, mass: 0.8 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 8, mass: 0.8 });

  const rawRotate = useTransform([springX, springY], ([x, y]) => 0.08 * x + 0.03 * y);
  const rotate = useSpring(rawRotate, { stiffness: 200, damping: 10 });

  const rawDist = useTransform([springX, springY], ([x, y]) => Math.sqrt(x * x + y * y));
  const rawScale = useTransform(rawDist, [0, 50, 200, 300], [1, 1.08, 1.18, 1.25]);
  const scale = useSpring(rawScale, { stiffness: 300, damping: 12 });

  const draggingRef = useRef(false);
  const nodeRef = useRef(null);
  const [hoverable, setHoverable] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const unsubX = springX.on('change', () =>
      setOffset({ x: springX.get(), y: springY.get() })
    );
    const unsubY = springY.on('change', () =>
      setOffset({ x: springX.get(), y: springY.get() })
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY]);

  const getAnchorCenter = useCallback(() => {
    const parent = nodeRef.current?.parentElement;
    if (!parent) return null;
    const rect = parent.getBoundingClientRect();
    return { x: rect.left + anchor.anchorX, y: rect.top + anchor.anchorY };
  }, [anchor]);

  useEffect(() => {
    const onPointerMove = (event) => {
      const center = getAnchorCenter();
      if (!center) return;
      const dx = event.clientX - center.x;
      const dy = event.clientY - center.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (draggingRef.current) {
        const clamp = dist > 300 ? 300 / dist : 1;
        rawX.set(dx * clamp);
        rawY.set(dy * clamp);
        return;
      }
      setHoverable(dist < hitRadius);
    };

    const onPointerDown = (event) => {
      const center = getAnchorCenter();
      if (!center) return;
      const dx = event.clientX - center.x;
      const dy = event.clientY - center.y;
      if (Math.sqrt(dx * dx + dy * dy) < hitRadius) {
        draggingRef.current = true;
      }
    };

    const onPointerUp = () => {
      if (draggingRef.current) {
        draggingRef.current = false;
        rawX.set(0);
        rawY.set(0);
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [rawX, rawY, getAnchorCenter, hitRadius]);

  const dist = Math.sqrt(offset.x * offset.x + offset.y * offset.y);
  const tetherOpacity = Math.min(dist / 80, 0.7);
  const bend = 0.25 * Math.min(dist / 200, 1) + 0.15;
  const ctrlX = 0.5 * offset.x + offset.y * bend;
  const ctrlY = 0.5 * offset.y - offset.x * bend;
  const strokeColor = inverted ? '#ffffff' : '#000000';

  return (
    <div
      ref={nodeRef}
      className="absolute select-none"
      style={{
        left: anchor.anchorX,
        top: anchor.anchorY,
        transform: 'translate(-50%, -50%)',
        cursor: hoverable ? 'grab' : 'default',
      }}
    >
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible"
        width="1"
        height="1"
      >
        <path
          d={`M 0 0 Q ${ctrlX} ${ctrlY} ${offset.x} ${offset.y}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth={1 + Math.min(dist / 150, 1.5)}
          opacity={tetherOpacity}
        />
        <circle
          cx={0}
          cy={0}
          r={2.5 + Math.min(dist / 100, 1.5)}
          fill={strokeColor}
          opacity={Math.min(1.5 * tetherOpacity, 0.7)}
        />
      </svg>
      <motion.div
        className="pointer-events-none font-bold uppercase"
        style={{
          x: springX,
          y: springY,
          rotate,
          scale,
          fontSize: `${fontSize}px`,
          lineHeight: 0.85,
        }}
      >
        {char}
      </motion.div>
    </div>
  );
}

function ElasticDisplayTitle({ text, className = '', inverted = false }) {
  const containerRef = useRef(null);
  const [fontSize, setFontSize] = useState(120);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.offsetWidth;
      const nonSpaceLen = text.replace(/ /g, '').length;
      const spaceCount = text.split(' ').length - 1;
      const computed = width / (0.72 * nonSpaceLen + 0.3 * spaceCount);
      setFontSize(Math.max(Math.min(computed, 200), 48));
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [text]);

  if (reduced) {
    return (
      <div ref={containerRef} className={className}>
        <span
          className="font-bold uppercase"
          style={{ fontSize: `${fontSize}px`, lineHeight: 0.85 }}
        >
          {text}
        </span>
      </div>
    );
  }

  const chars = text.split('');
  const anchors = [];
  let cursor = 0;
  for (const ch of chars) {
    if (ch === ' ') {
      cursor += 0.3 * fontSize;
    } else {
      const step = 0.72 * fontSize;
      anchors.push({ anchorX: cursor + step / 2, anchorY: 0.55 * fontSize });
      cursor += step;
    }
  }
  const visibleChars = chars.filter((ch) => ch !== ' ');

  return (
    <div ref={containerRef} className={className}>
      <div style={{ height: 1.3 * fontSize }}>
        <div className="relative" style={{ width: cursor, height: 1.3 * fontSize }}>
          {visibleChars.map((ch, idx) => (
            <ElasticChar
              key={`${ch}-${idx}`}
              char={ch}
              anchor={anchors[idx]}
              fontSize={fontSize}
              hitRadius={0.35 * fontSize}
              inverted={inverted}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TechMarquee() {
  const line = MARQUEE_STACK.map((item) => `${item}  ·  `).join('');
  return (
    <div className="overflow-hidden border-y border-accent/10 py-4">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-text/20 md:text-xs"
      >
        <span>{line + line}</span>
      </motion.div>
    </div>
  );
}

function LiveClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <span>{time || '--:--:--'}</span>;
}

export default function Hero() {
  const wrapperRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });
  const curtainY = useTransform(scrollYProgress, [0, 0.6], ['100%', '0%']);
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setProgress(Math.min(value / 0.6, 1));
  });

  const t = Math.min(progress / 0.6, 1);
  const primaryColor = `rgba(${17 + 238 * t}, ${17 + 238 * t}, ${17 + 238 * t}, 1)`;
  const mutedColor = `rgba(${156 + 99 * t}, ${163 + 92 * t}, ${175 + 80 * t}, ${0.4 + 0.2 * t})`;
  const subtleColor = `rgba(${255 * t}, ${255 * t}, ${255 * t}, 0.2)`;
  const borderColor =
    t > 0.5 ? `rgba(255,255,255,${0.2 + 0.3 * t})` : `rgba(0,0,0,${1 - t})`;

  return (
    <section id="hero" className="relative">
      <div ref={wrapperRef} className="relative">
        <div className="sticky top-0 min-h-screen overflow-hidden">
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 bg-black"
            style={{ y: curtainY }}
          />
          <div className="relative z-20 flex min-h-screen flex-col justify-between px-6 py-20 sm:px-10 lg:px-32">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] md:text-xs"
              style={{ color: mutedColor }}
            >
              <span>{PROFILE.name} — Portfolio</span>
              <span className="tabular-nums">
                <LiveClock />
              </span>
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <h1 style={{ color: primaryColor }}>
                  <ElasticDisplayTitle
                    text={PROFILE.firstName}
                    className="tracking-tighter"
                    inverted={t > 0.5}
                  />
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="-mt-1 text-[clamp(1.8rem,6vw,5rem)] font-bold uppercase leading-[0.85] tracking-tighter"
                style={{ color: subtleColor }}
              >
                <ScrambleText text={PROFILE.lastName} />
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.85 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                {PROFILE.roles.map((role, index) => (
                  <motion.span
                    key={role}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + 0.1 * index }}
                    className="cursor-default border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] md:text-xs"
                    style={{ borderColor, color: primaryColor }}
                  >
                    {role}
                  </motion.span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="mt-12 max-w-lg border-l-[3px] pl-6"
                style={{ borderColor: primaryColor }}
              >
                {PROFILE.taglines.map((line) => (
                  <p
                    key={line}
                    className="text-sm font-bold uppercase leading-relaxed tracking-[0.2em] md:text-base"
                    style={{ color: primaryColor }}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.4 }}
              className="flex items-end justify-between"
            >
              <div className="flex flex-wrap gap-4 font-mono text-[10px] sm:gap-6 md:text-xs">
                {['projects', 'blog', 'certifications', 'contact'].map((anchor) => (
                  <motion.a
                    key={anchor}
                    href={`#${anchor}`}
                    whileHover={{ y: -2 }}
                    className="border-b pb-0.5"
                    style={{ color: mutedColor, borderColor }}
                  >
                    {anchor}
                  </motion.a>
                ))}
                <motion.a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="border-b pb-0.5"
                  style={{ color: mutedColor, borderColor }}
                >
                  resume
                </motion.a>
              </div>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ color: subtleColor }}
              >
                scroll ↓
              </motion.div>
            </motion.div>
          </div>
        </div>
        <div className="h-[60vh]" />
      </div>

      <TechMarquee />

      <div className="px-6 pb-40 pt-32 sm:px-10 lg:px-32">
        <ScrollWordReveal
          text={PROFILE.subtitle}
          className="mb-24 text-xl font-bold uppercase leading-relaxed tracking-wide md:text-3xl lg:text-4xl"
          scrollSpan={0.45}
        />
        <ScrollWordReveal
          text={PROFILE.description}
          className="mb-24 text-lg font-bold uppercase leading-relaxed tracking-[0.15em] md:text-2xl lg:text-3xl"
          scrollSpan={0.4}
        />
        <ScrollWordReveal
          text={PROFILE.catchphrase}
          className="mb-4 text-lg font-bold uppercase tracking-[0.15em] md:text-2xl lg:text-3xl"
          scrollSpan={0.35}
        />
        <ScrollWordReveal
          text={PROFILE.catchphraseNote}
          className="font-mono text-sm text-gray-400 md:text-base"
          scrollSpan={0.25}
        />
      </div>
    </section>
  );
}
