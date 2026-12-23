import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Reveal from './Reveal';
import { PROJECTS } from '../data/portfolio';

function ProjectModal({ project, onClose }) {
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
      aria-label={project.title}
      data-lenis-prevent
      className="fixed inset-0 z-[200] overflow-y-auto bg-black text-white"
      initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
      animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      exit={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative z-10 flex items-center justify-between px-5 py-5 md:px-8 md:py-8 lg:px-32">
        <motion.button
          ref={closeBtnRef}
          onClick={handleClose}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55 }}
          whileHover={{ x: -4 }}
          className="flex items-center gap-2 border border-white/20 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-400 transition-colors hover:border-white/50 hover:text-white md:gap-3 md:px-5 md:py-2.5 md:text-[10px]"
          aria-label="Go back"
        >
          <ArrowLeft size={12} />
          Back
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex gap-2 md:gap-4"
        >
          {project.building && (
            <span className="flex items-center gap-1.5 border border-white/10 px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.15em] text-amber-600/70 md:gap-2 md:px-4 md:py-2.5 md:text-[10px]">
              Building
            </span>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 border border-white/20 px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.15em] text-gray-400 transition-colors hover:border-white/50 hover:text-white md:gap-2 md:px-4 md:py-2.5 md:text-[10px]"
            >
              <ExternalLink size={10} />
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 border border-white/20 px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.15em] text-gray-400 transition-colors hover:border-white/50 hover:text-white md:gap-2 md:px-4 md:py-2.5 md:text-[10px]"
            >
              <ExternalLink size={10} />
              Live
            </a>
          )}
        </motion.div>
      </div>

      <div className="relative z-10 px-5 pb-20 pt-4 md:px-8 md:pb-32 md:pt-8 lg:px-32">
        <div className="flex items-start">
          <div className="min-w-0 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-3 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 md:mb-6 md:text-[10px]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full md:h-2 md:w-2 ${
                  project.building ? 'bg-amber-500' : 'bg-green-500'
                }`}
              />
              {project.status}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
              className="mb-4 text-2xl font-bold uppercase tracking-tight md:mb-6 md:text-5xl lg:text-6xl"
            >
              {project.title}
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
              className="mb-5 h-[1px] origin-left bg-white/10 md:mb-8 md:h-[2px]"
            />

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mb-4 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-gray-300 md:mb-6 md:text-lg"
            >
              {project.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="mb-8 font-mono text-[10px] leading-relaxed tracking-[0.05em] text-gray-600 md:mb-12 md:text-xs"
            >
              {project.footnote}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="mb-8 md:mb-12"
            >
              <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 md:mb-5 md:text-[10px]">
                Key Features
              </p>
              <div className="space-y-2 md:space-y-4">
                {project.highlights.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.9 + 0.07 * idx,
                      duration: 0.5,
                      ease: [0.25, 0.1, 0, 1],
                    }}
                    className="border-l-[2px] border-white/20 py-1.5 pl-4 md:py-2 md:pl-6"
                  >
                    <p className="text-xs leading-relaxed text-gray-300 md:text-base">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.15 }}
            >
              <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 md:mb-5 md:text-[10px]">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {project.skills.map((skill, idx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + 0.05 * idx }}
                    className="border border-white/20 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.15em] text-gray-400 transition-colors duration-200 hover:border-white/50 hover:text-white md:px-4 md:py-2 md:text-[10px]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, isFirst, isLast, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className={`relative w-full cursor-pointer overflow-hidden border-accent bg-bg${
        isFirst ? '' : ' border-t-[3px]'
      }${isLast ? ' border-b-[3px]' : ''}`}
    >
      <div
        className="absolute inset-0 z-10 bg-black transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ transform: hovered ? 'translateY(0%)' : 'translateY(100%)' }}
      />
      <div className="relative z-20 px-6 py-10 md:px-8 md:py-24 lg:px-32 lg:py-32">
        <div className="flex items-start justify-between gap-4">
          <h3
            className="mb-3 text-xl font-bold uppercase tracking-tight transition-colors duration-500 md:mb-6 md:text-4xl lg:text-5xl"
            style={{ color: hovered ? '#fff' : '#000' }}
          >
            {project.title}
          </h3>
          <span
            className="mt-2 hidden flex-shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 md:block"
            style={{
              color: hovered ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.3)',
            }}
          >
            view details →
          </span>
        </div>

        <p
          className="mb-4 max-w-xl whitespace-pre-line text-[11px] leading-relaxed transition-colors duration-500 md:mb-10 md:text-base"
          style={{ color: hovered ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)' }}
        >
          {project.description}
        </p>

        {(project.github || project.live || project.building) && (
          <div className="mb-4 flex flex-wrap gap-2 md:mb-10 md:gap-4">
            {project.building && (
              <span
                className="relative z-30 inline-flex items-center border px-2 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.15em] md:px-4 md:py-2 md:text-xs"
                style={{
                  borderColor: hovered
                    ? 'rgba(217,119,6,0.3)'
                    : 'rgba(217,119,6,0.2)',
                  color: hovered ? 'rgba(251,191,36,0.7)' : 'rgba(217,119,6,0.5)',
                }}
              >
                Building
              </span>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="relative z-30 inline-flex items-center gap-1 border px-2 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.15em] transition-all duration-500 hover:scale-[1.02] md:gap-2 md:px-4 md:py-2 md:text-xs"
                style={{
                  borderColor: hovered
                    ? 'rgba(255,255,255,0.3)'
                    : 'rgba(0,0,0,0.3)',
                  color: hovered ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.8)',
                }}
              >
                <ExternalLink size={12} />
                GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="relative z-30 inline-flex items-center gap-1 border px-2 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.15em] transition-all duration-500 hover:scale-[1.02] md:gap-2 md:px-4 md:py-2 md:text-xs"
                style={{
                  borderColor: hovered
                    ? 'rgba(255,255,255,0.3)'
                    : 'rgba(0,0,0,0.3)',
                  color: hovered ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.8)',
                }}
              >
                <ExternalLink size={12} />
                Live Demo
              </a>
            )}
          </div>
        )}

        <div
          className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors duration-500 md:gap-6 md:text-xs"
          style={{ color: hovered ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)' }}
        >
          <p>
            STATUS: <span style={{ opacity: 0.7 }}>{project.status}</span>
          </p>
          <span
            className="hidden h-3 w-px md:inline-block"
            style={{
              backgroundColor: hovered
                ? 'rgba(255,255,255,0.2)'
                : 'rgba(0,0,0,0.2)',
            }}
          />
          <p
            className="tracking-[0.05em]"
            style={{
              color: hovered ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
            }}
          >
            {project.footnote}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const selectedProject = selectedIdx !== null ? PROJECTS[selectedIdx] : null;
  const visibleProjects = expanded ? PROJECTS : PROJECTS.slice(0, 2);

  return (
    <section id="projects">
      <div className="px-8 pb-6 pt-16 md:pb-12 md:pt-32 lg:px-32">
        <Reveal>
          <div className="flex items-center gap-6">
            <h2 className="text-2xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              PROJECTS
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
      </div>

      {visibleProjects.map((project, idx) => (
        <Reveal key={project.title} delay={0.08 * idx}>
          <ProjectCard
            project={project}
            isFirst={idx === 0}
            isLast={idx === visibleProjects.length - 1 && !expanded}
            onClick={() => setSelectedIdx(idx)}
          />
        </Reveal>
      ))}

      {PROJECTS.length > 2 && (
        <Reveal delay={0.1}>
          <div
            className={`flex justify-center border-accent px-5 py-10 md:px-8 md:py-16 lg:px-32${
              expanded ? ' border-b-[3px]' : ''
            }`}
          >
            <motion.button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
              variants={{ rest: { x: 0 }, hover: { x: 0 } }}
              className="group relative overflow-hidden border-[1.5px] border-black/40 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.3em] text-black md:px-10 md:py-4 md:text-xs"
            >
              <motion.span
                aria-hidden="true"
                variants={{ rest: { y: '101%' }, hover: { y: '0%' } }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0 bg-black"
              />
              <motion.span
                aria-hidden="true"
                variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="absolute left-0 top-0 h-[2px] w-full origin-left bg-accent-color"
              />
              <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-white">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={expanded ? 'less' : 'more'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0, 1] }}
                    className="inline-block whitespace-nowrap"
                  >
                    {expanded
                      ? 'View Less'
                      : `View More — ${PROJECTS.length - 2} more`}
                  </motion.span>
                </AnimatePresence>
                <motion.span
                  key={expanded ? 'up' : 'down'}
                  aria-hidden="true"
                  animate={{ y: expanded ? [-3, 0, -3] : [0, 3, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block"
                >
                  {expanded ? '↑' : '↓'}
                </motion.span>
              </span>
            </motion.button>
          </div>
        </Reveal>
      )}

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedIdx(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
