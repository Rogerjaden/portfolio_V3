import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

const AudioContext = createContext({
  playing: false,
  toggle: () => {},
  preview: () => {},
  stopPreview: () => {},
});

export function useVinylAudio() {
  return useContext(AudioContext);
}

function VinylDiscWidget() {
  const { playing, toggle, preview, stopPreview } = useVinylAudio();
  const [interacted, setInteracted] = useState(false);
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPast(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="fixed right-6 top-6 z-[100] cursor-pointer select-none md:right-8 md:top-8"
      onMouseEnter={preview}
      onMouseLeave={stopPreview}
      onClick={() => {
        if (!interacted) setInteracted(true);
        toggle();
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!interacted) setInteracted(true);
          toggle();
        }
      }}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title={playing ? 'Click to pause' : 'Click to play'}
    >
      <div className="flex items-center gap-3">
        <AnimatePresence mode="wait">
          {playing ? (
            <motion.span
              key="playing"
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 5 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted"
            >
              now playing
            </motion.span>
          ) : interacted || scrolledPast ? null : (
            <motion.span
              key="hint"
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 5 }}
              transition={{ duration: 0.4, delay: 2 }}
              className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.2em] text-muted"
            >
              click me
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>

        <div className="relative">
          <div
            className={`absolute -inset-2 rounded-full transition-opacity duration-700 ${
              playing ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(circle, rgba(138,138,138,0.08) 0%, transparent 70%)',
            }}
          />
          <div
            className={`relative h-12 w-12 rounded-full md:h-14 md:w-14 ${
              playing ? 'animate-[vinylSpin_2.5s_linear_infinite]' : ''
            }`}
            style={{
              background: `
                radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08) 0%, transparent 50%),
                radial-gradient(circle at center, #2a2a2a 0%, #1a1a1a 18%, #111 20%, #181818 35%, #111 37%, #181818 52%, #111 54%, #181818 69%, #111 71%, #1a1a1a 85%, #1e1e1e 100%)
              `,
              boxShadow: `
                0 2px 20px rgba(0,0,0,0.4),
                inset 0 1px 1px rgba(255,255,255,0.04),
                inset 0 -1px 1px rgba(0,0,0,0.3)
              `,
            }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.015) 30%, transparent 50%, rgba(255,255,255,0.01) 70%, rgba(255,255,255,0.03) 100%)',
              }}
            />
            <div
              className="absolute inset-[15%] rounded-full"
              style={{
                background:
                  'repeating-radial-gradient(circle at center, transparent 0px, transparent 1.5px, rgba(255,255,255,0.02) 2px, transparent 2.5px)',
              }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full md:h-6 md:w-6"
              style={{
                background:
                  'radial-gradient(circle at 35% 35%, #e0e0e0 0%, #b0b0b0 40%, #8a8a8a 80%, #6a6a6a 100%)',
                boxShadow:
                  'inset 0 1px 2px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.15)',
              }}
            >
              <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/60 shadow-inner" />
            </div>
            <div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function VinylPlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  const previewingRef = useRef(false);
  const unlockedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(PROFILE.music);
    audio.loop = true;
    audio.volume = 0.4;
    audio.preload = 'metadata';
    audioRef.current = audio;

    const unlock = () => {
      unlockedRef.current = true;
    };
    document.addEventListener('click', unlock, { once: true });

    return () => {
      audio.pause();
      audio.src = '';
      document.removeEventListener('click', unlock);
    };
  }, []);

  const syncPlaying = useCallback((value) => {
    playingRef.current = value;
    setPlaying(value);
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().catch(() => {});
    syncPlaying(true);
  }, [syncPlaying]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    syncPlaying(false);
  }, [syncPlaying]);

  const toggle = useCallback(() => {
    if (!audioRef.current) return;
    if (previewingRef.current) {
      previewingRef.current = false;
      return;
    }
    if (playingRef.current) {
      pause();
    } else {
      play();
    }
  }, [play, pause]);

  const preview = useCallback(() => {
    if (audioRef.current && !playingRef.current && unlockedRef.current) {
      previewingRef.current = true;
      play();
    }
  }, [play]);

  const stopPreview = useCallback(() => {
    if (audioRef.current && previewingRef.current) {
      previewingRef.current = false;
      pause();
    }
  }, [pause]);

  return (
    <AudioContext.Provider value={{ playing, toggle, preview, stopPreview }}>
      {children}
      <VinylDiscWidget />
    </AudioContext.Provider>
  );
}
