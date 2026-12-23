import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal';
import ScrambleText from './ScrambleText';
import { PROFILE } from '../data/portfolio';

function EditorialInput({
  name,
  type = 'text',
  placeholder,
  autoComplete,
  textarea,
  rows,
  resetSignal,
}) {
  const [value, setValue] = useState('');
  const [pulseKey, setPulseKey] = useState(0);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (resetSignal > 0) setValue('');
  }, [resetSignal]);

  const baseClass =
    'relative w-full bg-transparent px-0 py-3 font-mono text-xs uppercase tracking-[0.1em] text-accent placeholder:text-muted/50 focus:outline-none';

  const handleChange = (e) => {
    setValue(e.target.value);
    setPulseKey((prev) => prev + 1);
  };

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          name={name}
          required
          autoComplete={autoComplete}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          name={name}
          type={type}
          required
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={baseClass}
        />
      )}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-accent/20" />
      <motion.span
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
        initial={false}
        animate={{ scaleX: focused || value.length > 0 ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        key={pulseKey}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent"
        initial={{ opacity: 0.9, scaleX: 1 }}
        animate={{ opacity: 0, scaleX: 1.02 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      />
      {focused && (
        <motion.span
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 font-mono text-xs text-accent"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          ▍
        </motion.span>
      )}
    </div>
  );
}

function TransmissionOverlay({ state }) {
  const headline = useMemo(() => {
    if (state === 'sending') return 'TRANSMITTING';
    if (state === 'sent') return 'MESSAGE DELIVERED';
    if (state === 'error') return 'TRANSMISSION FAILED';
    return '';
  }, [state]);

  return (
    <AnimatePresence>
      {state && (
        <motion.div
          className="fixed inset-0 z-[400] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-bg"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-bg"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="relative z-10 flex flex-col items-center gap-6 px-8 text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, delay: 0.45 }}
          >
            <motion.div
              className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted"
              animate={state === 'sending' ? { opacity: [0.4, 1, 0.4] } : { opacity: 1 }}
              transition={
                state === 'sending'
                  ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.3 }
              }
            >
              {state === 'sending' && '// uplink'}
              {state === 'sent' && '// confirmed'}
              {state === 'error' && '// aborted'}
            </motion.div>
            <h2 className="text-3xl font-bold uppercase tracking-tight text-accent md:text-5xl lg:text-6xl">
              {headline}
            </h2>
            {state === 'sending' && (
              <div className="mt-2 h-px w-48 overflow-hidden bg-accent/20">
                <motion.div
                  className="h-full w-1/3 bg-accent"
                  animate={{ x: ['-100%', '300%'] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            )}
            {state === 'sent' && (
              <motion.svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                className="text-accent"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 15 }}
              >
                <motion.path
                  d="M10 24 L20 34 L38 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' }}
                />
              </motion.svg>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [overlayState, setOverlayState] = useState(null);
  const [resetSignal, setResetSignal] = useState(0);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    const subject = String(formData.get('subject') || 'Portfolio message');
    const message = String(formData.get('message') || '');

    setStatus('sending');
    setOverlayState('sending');

    const endpoint = import.meta.env.VITE_CONTACT_FORM_URL;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          setStatus('sent');
          setOverlayState('sent');
          setResetSignal((n) => n + 1);
        } else {
          setStatus('error');
          setOverlayState('error');
        }
      } catch {
        setStatus('error');
        setOverlayState('error');
      } finally {
        setTimeout(() => {
          setOverlayState(null);
          setStatus('idle');
        }, 1800);
      }
      return;
    }

    // Smooth mailto fallback (same privacy-first flow as portfolioV1)
    setTimeout(() => {
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
      setStatus('sent');
      setOverlayState('sent');
      setResetSignal((n) => n + 1);
      setTimeout(() => {
        setOverlayState(null);
        setStatus('idle');
      }, 1800);
    }, 650);
  };

  return (
    <>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-6 lg:-mt-[100px]"
      >
        <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Send a message
        </p>
        <EditorialInput
          name="name"
          placeholder="Your name"
          autoComplete="name"
          resetSignal={resetSignal}
        />
        <EditorialInput
          name="email"
          type="email"
          placeholder="Your email"
          autoComplete="email"
          resetSignal={resetSignal}
        />
        <EditorialInput
          name="subject"
          placeholder="Subject"
          autoComplete="off"
          resetSignal={resetSignal}
        />
        <EditorialInput
          name="message"
          textarea
          rows={4}
          placeholder="Your message"
          autoComplete="off"
          resetSignal={resetSignal}
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group relative inline-block overflow-hidden border border-accent px-8 py-3 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-accent hover:text-bg disabled:opacity-50"
        >
          {status === 'sending'
            ? 'Sending...'
            : status === 'sent'
              ? 'Sent!'
              : status === 'error'
                ? 'Failed — retry'
                : 'Send Message →'}
        </button>
      </motion.form>
      <TransmissionOverlay state={overlayState} />
    </>
  );
}

export default function Contact() {
  const [filling, setFilling] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startHold = useCallback(() => {
    if (previewOpen) return;
    setFilling(true);
    clearTimer();
    timerRef.current = setTimeout(() => {
      setPreviewOpen(true);
    }, 3000);
  }, [previewOpen, clearTimer]);

  const cancelHold = useCallback(() => {
    if (previewOpen) return;
    setFilling(false);
    clearTimer();
  }, [previewOpen, clearTimer]);

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    setFilling(false);
    clearTimer();
  }, [clearTimer]);

  useEffect(() => () => clearTimer(), [clearTimer]);

  useEffect(() => {
    if (!previewOpen) return undefined;
    document.body.style.overflow = 'hidden';
    document.dispatchEvent(new Event('lenis:stop'));
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closePreview();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.dispatchEvent(new Event('lenis:start'));
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [previewOpen, closePreview]);

  return (
    <section id="contact">
      <div className="px-8 pb-12 pt-32 lg:px-32">
        <Reveal>
          <div className="mb-24 flex items-center gap-6">
            <h2 className="text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              <ScrambleText text="LET'S TALK" />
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

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <a
            href={PROFILE.resume}
            download="Roger-Jaden-Resume.pdf"
            className="relative inline-block overflow-hidden border border-accent px-10 py-4 font-mono text-xs uppercase tracking-[0.2em]"
            onMouseEnter={startHold}
            onMouseLeave={cancelHold}
            onTouchStart={(e) => {
              e.preventDefault();
              startHold();
            }}
            onTouchEnd={cancelHold}
          >
            <motion.span
              className="absolute inset-x-0 bottom-0 bg-accent"
              initial={{ height: '0%' }}
              animate={{ height: filling ? '110%' : '0%' }}
              transition={
                filling
                  ? { type: 'spring', stiffness: 30, damping: 12, mass: 1.5 }
                  : { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
              }
            >
              <svg
                className="absolute left-0 top-0 w-[200%] -translate-y-[60%] animate-[waveDrift_3.5s_ease-in-out_infinite]"
                viewBox="0 0 800 40"
                preserveAspectRatio="none"
                style={{ height: '22px' }}
              >
                <path
                  fill="#111111"
                  className="animate-[wave_3s_ease-in-out_infinite]"
                  d="M0,20 C80,8 160,32 240,20 C320,8 400,32 480,20 C560,8 640,32 720,20 C800,8 800,32 800,20 L800,40 L0,40 Z"
                />
              </svg>
              <svg
                className="absolute left-0 top-0 w-[200%] -translate-y-[45%] animate-[waveDrift2_4.5s_ease-in-out_infinite]"
                viewBox="0 0 800 30"
                preserveAspectRatio="none"
                style={{ height: '16px', opacity: 0.5 }}
              >
                <path
                  fill="#111111"
                  className="animate-[wave2_2.5s_ease-in-out_infinite]"
                  d="M0,15 C100,6 200,24 300,15 C400,6 500,24 600,15 C700,6 800,24 800,15 L800,30 L0,30 Z"
                />
              </svg>
            </motion.span>
            <AnimatePresence mode="wait">
              {filling ? (
                <motion.span
                  key="filled"
                  className="relative z-10 text-bg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  Download Resume ↓
                </motion.span>
              ) : (
                <motion.span
                  key="empty"
                  className="relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  Download Resume ↓
                </motion.span>
              )}
            </AnimatePresence>
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
        >
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            ↑
          </motion.span>
          <span className="hidden md:inline">hover for 3s to preview</span>
          <span className="md:hidden">hold for 3s to preview</span>
        </motion.p>

        <AnimatePresence>
          {previewOpen && (
            <>
              <motion.div
                className="fixed inset-0 z-[299] bg-black/60 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={closePreview}
              />
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Resume Preview"
                className="fixed left-1/2 top-1/2 z-[300] overflow-hidden rounded border border-white/10 bg-black shadow-2xl"
                style={{
                  width: 'min(90vw, 56vh)',
                  height: 'min(90vh, 80vh)',
                }}
                initial={{ opacity: 0, scale: 0.95, y: '-45%', x: '-50%' }}
                animate={{ opacity: 1, scale: 1, y: '-50%', x: '-50%' }}
                exit={{ opacity: 0, scale: 0.95, y: '-45%', x: '-50%' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                    Resume Preview
                  </span>
                  <div className="flex items-center gap-5">
                    <a
                      href={PROFILE.resume}
                      download="Roger-Jaden-Resume.pdf"
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
                    >
                      Download ↓
                    </a>
                    <button
                      type="button"
                      onClick={closePreview}
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
                    >
                      Close ×
                    </button>
                  </div>
                </div>
                <div className="h-[calc(100%-40px)] w-full overflow-auto">
                  <iframe
                    src={`${PROFILE.resume}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&zoom=page-fit`}
                    className="h-full w-full"
                    title="Resume Preview"
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-4">
            {Object.entries(PROFILE.social).map(([key, { url, display }], idx) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * idx, ease: 'easeOut' }}
              >
                <motion.a
                  href={url}
                  target={key === 'email' ? undefined : '_blank'}
                  rel={key === 'email' ? undefined : 'noopener noreferrer'}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="group block border-l-[3px] border-transparent py-3 pl-6 text-sm text-muted-light transition-all duration-200 hover:border-accent-color hover:text-accent-color"
                >
                  <span className="mr-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent-color">
                    {key.toUpperCase()}:
                  </span>
                  {display}
                </motion.a>
              </motion.div>
            ))}
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
