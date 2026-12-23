import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import Reveal from './Reveal';
import { CERTIFICATIONS } from '../data/portfolio';

export default function Certifications() {
  const [activeId, setActiveId] = useState(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  const closeModal = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    const onMouseDown = (e) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target)) {
        closeModal();
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [closeModal]);

  useEffect(() => {
    if (activeId === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeId, closeModal]);

  useEffect(() => {
    if (activeId !== null) {
      document.body.style.overflow = 'hidden';
      document.dispatchEvent(new Event('lenis:stop'));
      const timer = setTimeout(() => closeBtnRef.current?.focus(), 100);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
        document.dispatchEvent(new Event('lenis:start'));
      };
    }
    return undefined;
  }, [activeId]);

  const activeCert =
    activeId !== null ? CERTIFICATIONS.find((c) => c.id === activeId) : null;

  return (
    <section id="certifications" aria-label="Certifications">
      <div className="px-8 py-16 md:py-32 lg:px-32">
        <Reveal>
          <div className="mb-12 flex items-center gap-6 md:mb-24">
            <h2 className="text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              CERTIFICATIONS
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

        <div className="grid grid-cols-2 gap-1 sm:gap-3 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={0.04 * idx}>
              <motion.button
                type="button"
                onClick={() => setActiveId(cert.id)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="group relative flex h-full w-full items-center gap-2 overflow-hidden border-l-[2px] border-accent-color p-2 text-left sm:gap-4 sm:border-l-[3px] sm:p-5"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                <div className="relative z-10 flex h-7 w-7 flex-shrink-0 items-center justify-center border border-accent/20 font-mono text-[9px] font-bold tracking-[0.1em] text-accent transition-colors duration-300 group-hover:border-white/30 group-hover:text-white sm:h-9 sm:w-9 sm:text-[10px] md:h-10 md:w-10">
                  {cert.monogram}
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="mb-0.5 truncate text-[7px] uppercase tracking-[0.15em] text-muted transition-colors duration-300 group-hover:text-white/50 sm:mb-1 sm:text-[10px] sm:tracking-[0.2em]">
                    {cert.issuer} · {cert.date}
                  </p>
                  <h3 className="text-[8px] font-bold uppercase leading-tight tracking-wide transition-colors duration-300 group-hover:text-white sm:text-xs md:text-sm">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-[7px] uppercase tracking-[0.1em] text-muted transition-colors duration-300 group-hover:text-white/50 sm:mt-2 sm:text-[10px] sm:tracking-[0.15em]">
                    {cert.ongoing ? '▸ in progress' : '✓ completed'}
                  </p>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
          >
            <motion.div
              ref={dialogRef}
              data-lenis-prevent
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-black p-8 text-white md:p-10"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="absolute right-6 top-6 text-gray-500 transition-colors hover:text-white"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="mb-6 flex items-center gap-4">
                <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded border border-white/15 bg-white/10 font-mono text-xs font-bold tracking-[0.15em] text-white md:h-14 md:w-14">
                  {activeCert.monogram}
                </div>
                <div>
                  <p className="mb-0.5 text-xs uppercase tracking-[0.2em] text-gray-500">
                    {activeCert.issuer}
                  </p>
                  <h3 className="text-lg font-bold uppercase tracking-wide md:text-xl">
                    {activeCert.title}
                  </h3>
                </div>
              </div>

              <p className="mb-6 text-xs text-gray-500">
                {activeCert.date}
                {activeCert.ongoing && ' · in progress'}
              </p>

              <div className="mb-6 h-px w-full bg-white/10" />

              <p className="mb-8 text-sm leading-relaxed text-gray-300">
                {activeCert.description}
              </p>

              <div className="mb-8 flex flex-wrap gap-2">
                {activeCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-gray-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {activeCert.credentialURL && (
                <a
                  href={activeCert.credentialURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-gray-400 transition-colors hover:text-white"
                >
                  <ExternalLink size={12} />
                  verify credential
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
