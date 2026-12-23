import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Reveal from './Reveal';
import { EXPERIENCE } from '../data/portfolio';

function ExperienceModal({ exp, onClose }) {
  const closeBtnRef = useRef(null);
  const handleClose = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [handleClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.dispatchEvent(new Event('lenis:stop'));
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 300);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      document.dispatchEvent(new Event('lenis:start'));
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={exp.title}
      data-lenis-prevent
      className="fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden bg-black text-white"
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative z-10 flex items-center px-5 py-5 md:px-8 md:py-6 lg:px-32">
        <motion.button
          ref={closeBtnRef}
          onClick={handleClose}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          whileHover={{ x: -4 }}
          className="flex items-center gap-2.5 border border-white/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400 transition-colors hover:border-white/50 hover:text-white md:gap-3 md:px-5"
          aria-label="Go back"
        >
          <ArrowLeft size={13} />
          Back
        </motion.button>
      </div>

      <div className="relative z-10 px-5 pb-20 pt-4 md:px-8 md:pb-12 md:pt-4 lg:px-32">
        <div className="flex items-start gap-12 lg:gap-20">
          <div className="min-w-0 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
              className="mb-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 lg:hidden"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {exp.year}
            </motion.div>

            <div className="hidden flex-wrap items-center gap-5 lg:flex">
              <motion.span
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
                className="inline-block bg-white px-5 py-2 font-mono text-sm font-bold text-black"
              >
                {exp.year}
              </motion.span>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500"
              >
                <span>{exp.location}</span>
                <span className="text-gray-700">—</span>
                <span>{exp.duration}</span>
              </motion.div>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
              className="text-2xl font-bold uppercase tracking-tight lg:mt-6 lg:text-5xl"
            >
              {exp.title}
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
              className="mt-5 h-[1px] origin-left bg-white/10 md:h-[2px] lg:mt-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-300 lg:mt-6 lg:text-base"
            >
              {exp.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="mt-5 font-mono text-[10px] leading-relaxed tracking-[0.05em] text-gray-600 lg:hidden"
            >
              {exp.location} · {exp.duration}
            </motion.p>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-3 lg:gap-10">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="lg:col-span-2"
              >
                <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 lg:mb-5 lg:text-[10px]">
                  Key Highlights
                </p>
                <div className="space-y-2 lg:space-y-3">
                  {exp.highlights.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.85 + 0.06 * idx,
                        duration: 0.5,
                        ease: [0.25, 0.1, 0, 1],
                      }}
                      className="border-l-[2px] border-white/20 py-1.5 pl-4 lg:py-2 lg:pl-5"
                    >
                      <p className="text-xs leading-relaxed text-gray-300 lg:text-sm">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
              >
                <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 lg:mb-4 lg:text-[10px]">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-1.5 lg:gap-2">
                  {exp.skills.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 1.15 + 0.04 * idx,
                        duration: 0.4,
                        ease: 'easeOut',
                      }}
                      className="border border-white/20 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.15em] text-gray-400 transition-colors duration-200 hover:border-white/50 hover:text-white lg:px-3 lg:text-[10px]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
            className="sticky top-16 hidden flex-shrink-0 lg:block"
          >
            <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 xl:h-48 xl:w-48">
              <span className="font-mono text-4xl font-bold tracking-[0.2em] text-white/80">
                {exp.monogram}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function ExperienceRow({ exp, index, onSelect }) {
  const isPresent = /present/i.test(exp.duration);

  return (
    <Reveal delay={0.08 * index}>
      <div onClick={onSelect} className="group relative cursor-pointer">
        <span className="pointer-events-none absolute left-[1px] top-[26px] z-10 md:top-[30px]">
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
            className="block"
          >
            <span className="relative flex h-4 w-4 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-125">
              <span className="absolute inset-0 rounded-full bg-accent opacity-0 blur-[6px] transition-opacity duration-300 group-hover:opacity-40" />
              <span className="absolute inset-0 rounded-full bg-accent/25 opacity-0 group-hover:animate-ping group-hover:opacity-100" />
              <span className="relative h-4 w-4 rounded-full border-2 border-accent bg-bg transition-colors duration-300 group-hover:bg-accent" />
              {isPresent && (
                <span className="absolute h-1.5 w-1.5 rounded-full bg-accent transition-colors duration-300 group-hover:bg-bg" />
              )}
            </span>
          </motion.span>
        </span>

        <div className="ml-6 rounded-xl px-4 py-5 transition-[transform,background-color] duration-300 ease-out group-hover:translate-x-2 group-hover:bg-hover-bg group-active:translate-x-1 md:px-5 md:py-6">
          <div className="mb-2.5 flex flex-wrap items-center gap-3">
            <span className="inline-block bg-accent-color px-3 py-1 font-mono text-[10px] font-bold text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] md:px-3.5 md:text-xs">
              {exp.year}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-muted-light md:text-[10px]">
              {exp.duration}
            </span>
            {isPresent && (
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent-color md:text-[10px]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Now
              </span>
            )}
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="relative mb-2 inline-block text-base font-bold uppercase tracking-wide md:text-xl">
                {exp.title}
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </h3>
              <p className="text-sm leading-relaxed text-muted-light transition-colors duration-300 group-hover:text-text md:text-base">
                {exp.description}
              </p>
            </div>

            <span className="mt-1 hidden flex-shrink-0 translate-x-1 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-color opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 md:flex">
              view details
              <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Experience() {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 60%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const selectedExp = selectedIdx !== null ? EXPERIENCE[selectedIdx] : null;

  return (
    <section id="experience">
      <div className="px-5 py-14 md:px-8 md:py-32 lg:px-32">
        <Reveal>
          <div className="mb-10 flex items-center gap-6 md:mb-24">
            <h2 className="text-3xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              EXPERIENCE
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0, 1] }}
              className="hidden h-[3px] flex-1 origin-left bg-accent md:block"
            />
          </div>
        </Reveal>

        <div ref={trackRef} className="relative">
          <div className="absolute bottom-8 left-2 top-8 w-[2px] bg-accent/15" />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-8 left-2 top-8 w-[2px] origin-top bg-accent"
          />
          <div className="space-y-3 md:space-y-5">
            {EXPERIENCE.map((exp, idx) => (
              <ExperienceRow
                key={exp.title}
                exp={exp}
                index={idx}
                onSelect={() => setSelectedIdx(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedExp && (
          <ExperienceModal exp={selectedExp} onClose={() => setSelectedIdx(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
