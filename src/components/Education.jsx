import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Reveal from './Reveal';
import { EDUCATION } from '../data/portfolio';

function EducationModal({ edu, onClose }) {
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
    <>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={edu.title}
        data-lenis-prevent
        className="fixed inset-y-0 left-0 z-[200] w-full overflow-x-hidden bg-black text-white lg:w-1/2"
        initial={{ x: '-100%' }}
        animate={{ x: '0%' }}
        exit={{ x: '-100%' }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="flex h-full flex-col overflow-y-auto overflow-x-hidden px-5 pb-20 pt-7 md:px-8 md:py-8 lg:px-16">
          <motion.button
            ref={closeBtnRef}
            onClick={handleClose}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ x: -4 }}
            className="mb-7 flex w-fit items-center gap-2.5 border border-white/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400 transition-colors hover:border-white/50 hover:text-white md:mb-12 md:gap-3 md:px-5"
            aria-label="Go back"
          >
            <ArrowLeft size={13} />
            Back
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
            className="mb-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 lg:hidden"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            {edu.year}
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="hidden w-fit bg-white px-6 py-2.5 font-mono text-sm font-bold text-black lg:mb-6 lg:inline-block"
          >
            {edu.year}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
            className="text-2xl font-bold uppercase tracking-tight lg:mb-4 lg:text-5xl"
          >
            {edu.title}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="hidden flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.2em] text-gray-500 lg:mb-6 lg:flex"
          >
            <span>{edu.location}</span>
            <span className="text-gray-700">—</span>
            <span>{edu.duration}</span>
            {edu.gpa && (
              <>
                <span className="text-gray-700">—</span>
                <span>CGPA: {edu.gpa}</span>
              </>
            )}
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.65, duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
            className="mt-5 h-[1px] origin-left bg-white/10 lg:mb-8 lg:mt-0 lg:h-[2px]"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-5 text-sm leading-relaxed text-gray-300 lg:mb-10 lg:mt-0 lg:text-base"
          >
            {edu.description}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            className="mt-5 font-mono text-[10px] leading-relaxed tracking-[0.05em] text-gray-600 lg:hidden"
          >
            {edu.location} · {edu.duration}
            {edu.gpa ? ` · CGPA: ${edu.gpa}` : ''}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 lg:mb-10 lg:mt-0"
          >
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 lg:mb-4 lg:text-[10px]">
              Highlights
            </p>
            <div className="space-y-2 lg:space-y-4">
              {edu.highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.85 + 0.08 * idx }}
                  className="border-l-[2px] border-white/20 py-1.5 pl-4 lg:pl-5"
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
            transition={{ delay: 1 }}
            className="mt-8 lg:mt-0"
          >
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 lg:mb-4 lg:text-[10px]">
              Key Coursework
            </p>
            <div className="flex flex-wrap gap-1.5 lg:gap-2">
              {edu.coursework.map((course, idx) => (
                <motion.span
                  key={course}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.05 + 0.04 * idx }}
                  className="border border-white/20 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-gray-400 transition-colors duration-200 hover:border-white/50 hover:text-white lg:px-3 lg:text-[10px]"
                >
                  {course}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="fixed inset-y-0 right-0 z-[200] hidden w-1/2 items-center justify-center bg-[#0a0a0a] lg:flex"
        initial={{ x: '100%' }}
        animate={{ x: '0%' }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
          className="relative flex h-64 w-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-center xl:h-80 xl:w-80"
        >
          <span className="font-mono text-5xl font-bold tracking-[0.2em] text-white">
            {edu.monogram}
          </span>
          <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-gray-500">
            B.E. ECE · 2022–2026
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={handleClose}
        className="fixed inset-0 z-[199] bg-black/60 lg:hidden"
      />
    </>
  );
}

export default function Education() {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const selectedEdu = selectedIdx !== null ? EDUCATION[selectedIdx] : null;

  return (
    <section id="education">
      <div className="px-5 py-14 md:px-8 md:py-32 lg:px-32">
        <Reveal>
          <div className="mb-10 flex items-center gap-6 md:mb-24">
            <h2 className="text-3xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              EDUCATION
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

        <div className="space-y-4">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.title} delay={0.08 * idx}>
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                onClick={() => setSelectedIdx(idx)}
                className="group cursor-pointer border-l-[3px] border-accent py-5 pl-5 transition-colors duration-200 hover:bg-hover-bg md:py-6 md:pl-8"
              >
                <div className="flex items-start gap-4 md:gap-8">
                  <div className="flex-shrink-0 pt-0.5">
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className="inline-block bg-accent-color px-3.5 py-1.5 font-mono text-xs font-bold text-white transition-shadow duration-300 group-hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] md:px-5 md:py-2 md:text-base"
                    >
                      {edu.year}
                    </motion.span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="mb-2 text-base font-bold uppercase tracking-wide md:text-xl">
                          {edu.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-light md:text-base">
                          {edu.description}
                        </p>
                      </div>
                      <span className="mt-1 hidden flex-shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-accent-color md:block">
                        view details →
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedEdu && (
          <EducationModal edu={selectedEdu} onClose={() => setSelectedIdx(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
