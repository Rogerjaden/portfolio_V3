import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Volume2, VolumeX, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolio';

const STORAGE_MESSAGES_KEY = 'rogyy.messages.v1';
const STORAGE_OPEN_KEY = 'rogyy.open.v1';

const STARTER_PROMPTS = [
  "what's roger working on?",
  'show me his backend & ai projects',
  'how do i contact him?',
];

function buildLocalReply(query) {
  const q = query.toLowerCase();

  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
    return [
      `You can reach **${PROFILE.name}** directly:`,
      `- **Email:** [${PROFILE.email}](mailto:${PROFILE.email})`,
      `- **LinkedIn:** [${PROFILE.social.linkedin.display}](${PROFILE.social.linkedin.url})`,
      `- **GitHub:** [${PROFILE.social.github.display}](${PROFILE.social.github.url})`,
      `- **Resume:** [Download PDF](${PROFILE.resume})`,
      '',
      'He is currently preparing for **SDE-1 / Java Backend** roles and open to backend, full-stack, or applied AI opportunities.',
    ].join('\n');
  }

  if (q.includes('cloudvault') || q.includes('working on') || q.includes('current')) {
    const cv = PROJECTS[0];
    return [
      `Right now Roger is building **${cv.title}** and sharpening his backend + system design fundamentals for **SDE-1** roles:`,
      `- **${cv.title}:** ${cv.description}`,
      `- **Architecture:** Spring Boot REST APIs, PostgreSQL transactions & indexing, Kafka async consumers, Redis caching/rate limiting, AWS S3 storage, Docker Compose & GitHub Actions.`,
      `- **Also active on:** LeetCode (**200+ problems solved** in Java) and open-source/freelance builds.`,
    ].join('\n');
  }

  if (q.includes('project') || q.includes('ai') || q.includes('ml') || q.includes('bookmyshow') || q.includes('femoral')) {
    return [
      "Here are Roger's featured builds:",
      ...PROJECTS.map(
        (p) =>
          `- **${p.title}** (\`${p.status}\`): ${p.description}${
            p.live ? ` · [Live Demo](${p.live})` : ''
          }${p.github ? ` · [GitHub](${p.github})` : ''}`
      ),
    ].join('\n');
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('java') || q.includes('spring')) {
    return [
      "Roger's core engineering toolkit:",
      ...SKILLS.map((s) => `- **${s.title}:** ${s.description}`),
    ].join('\n');
  }

  if (q.includes('intern') || q.includes('exp') || q.includes('work')) {
    return [
      "Roger's experience timeline:",
      ...EXPERIENCE.map((e) => `- **${e.title}** (${e.duration}): ${e.description}`),
    ].join('\n');
  }

  if (q.includes('edu') || q.includes('college') || q.includes('degree') || q.includes('cert')) {
    const edu = EDUCATION[0];
    return [
      `**${edu.title}** (${edu.duration}, CGPA: ${edu.gpa})`,
      '',
      '**Certifications & Honors:**',
      ...CERTIFICATIONS.map((c) => `- **${c.title}** — ${c.issuer} (${c.date})`),
    ].join('\n');
  }

  return [
    `**${PROFILE.name}** is a **Java Backend**, **SDE**, and **AI/ML** developer from Tamil Nadu, India (B.E. ECE, 2022–2026).`,
    '- **Key Projects:** CloudVault, BookMyShow Clone (live on Render), Femoral Stem Classification (93.37% test accuracy), and User Management System.',
    '- **Core Stack:** Java, Spring Boot, Spring Security, PostgreSQL, MySQL, Kafka, Redis, Docker, React, PyTorch.',
    '- Ask me about his **projects**, **internships**, **skills**, **education**, or **contact links**!',
  ].join('\n');
}

function GhostIcon({ size = 22, className = '' }) {
  return (
    <img
      src="/ghost.svg"
      alt=""
      width={size}
      height={size}
      className={className}
    />
  );
}

function MarkdownBubble({ text }) {
  return (
    <div className="awwryy-md whitespace-pre-wrap break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
          ul: ({ children }) => <ul className="my-2 space-y-1 pl-1">{children}</ul>,
          ol: ({ children }) => (
            <ol className="my-2 list-decimal space-y-1 pl-4">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="flex gap-2 before:text-accent/60 before:content-['▸'] [&>p]:m-0">
              <span className="block flex-1">{children}</span>
            </li>
          ),
          a: ({ href, children }) => {
            const external = Boolean(href && /^(https?:|mailto:|tel:)/i.test(href));
            return (
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="font-bold underline decoration-accent/50 underline-offset-2 hover:bg-accent/10 hover:decoration-accent"
              >
                {children}
              </a>
            );
          },
          strong: ({ children }) => (
            <strong className="font-bold text-accent">{children}</strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          code: ({ children }) => (
            <code className="border border-accent/20 bg-accent/5 px-1 py-0.5 font-mono text-[11px]">
              {children}
            </code>
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export default function RogyyChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [streaming, setStreaming] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [error, setError] = useState(false);

  const listRef = useRef(null);
  const hydratedRef = useRef(false);
  const voiceAudioRef = useRef(null);

  useEffect(() => {
    if (!hydratedRef.current) {
      hydratedRef.current = true;
      try {
        const saved = sessionStorage.getItem(STORAGE_MESSAGES_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
        }
        if (sessionStorage.getItem(STORAGE_OPEN_KEY) === '1') setOpen(true);
      } catch {
        // ignore storage errors
      }
    }
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      sessionStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(messages));
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      sessionStorage.setItem(STORAGE_OPEN_KEY, open ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, streaming]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const stopSpeech = useCallback(() => {
    if (voiceAudioRef.current) {
      voiceAudioRef.current.pause();
      voiceAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakText = useCallback(
    async (rawMarkdown) => {
      stopSpeech();
      const plain = rawMarkdown
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[*_`#▸]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (!plain) return;

      const apiBase = import.meta.env.VITE_API_BASE_URL;
      const directKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
      const voiceId = import.meta.env.VITE_ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';

      try {
        if (apiBase) {
          const res = await fetch(`${apiBase}/api/tts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: plain }),
          });
          if (res.ok) {
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const audio = new Audio(url);
            voiceAudioRef.current = audio;
            audio.play().catch(() => {});
            return;
          }
        } else if (directKey) {
          const res = await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'xi-api-key': directKey,
              },
              body: JSON.stringify({
                text: plain.slice(0, 500),
                model_id: 'eleven_turbo_v2_5',
              }),
            }
          );
          if (res.ok) {
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const audio = new Audio(url);
            voiceAudioRef.current = audio;
            audio.play().catch(() => {});
            return;
          }
        }
      } catch {
        // fallback to Web Speech API
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(plain);
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      }
    },
    [stopSpeech]
  );

  const sendPrompt = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    setError(false);
    setInput('');
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const assistantId = `a-${Date.now() + 1}`;
    setMessages((prev) => [...prev, userMsg]);
    setStreaming(true);

    let fullReply = null;
    const chatApiUrl =
      import.meta.env.VITE_CHAT_API_URL ||
      (import.meta.env.VITE_API_BASE_URL
        ? `${import.meta.env.VITE_API_BASE_URL}/api/chat`
        : null);

    if (chatApiUrl) {
      try {
        const res = await fetch(chatApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [...messages, userMsg].map((m) => ({
              role: m.role,
              content: m.text,
            })),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) fullReply = data.reply;
        }
      } catch {
        // gracefully fallback to local portfolio assistant
      }
    }

    if (!fullReply) {
      fullReply = buildLocalReply(trimmed);
    }

    // Stream smoothly word-by-word so the UX feels snappy and alive
    const tokens = fullReply.split(/(\s+)/);
    setMessages((prev) => [...prev, { id: assistantId, role: 'assistant', text: '' }]);

    let current = '';
    for (let i = 0; i < tokens.length; i += 2) {
      current += (tokens[i] || '') + (tokens[i + 1] || '');
      const snapshot = current;
      await new Promise((r) => setTimeout(r, 18));
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, text: snapshot } : m))
      );
    }

    setStreaming(false);
    if (voiceEnabled) {
      speakText(fullReply);
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        initial={{ opacity: 0, scale: 0.6, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          delay: 1.2,
          duration: 0.5,
          type: 'spring',
          stiffness: 180,
          damping: 14,
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group fixed bottom-6 right-6 z-[180] flex h-14 w-14 items-center justify-center border border-accent bg-bg text-accent shadow-lg transition-colors hover:bg-accent md:h-16 md:w-16"
        aria-label={open ? 'Close Rogyy' : 'Open Rogyy'}
      >
        <motion.div
          animate={open ? { y: 0 } : { y: [0, -3, 0] }}
          transition={
            open
              ? { duration: 0.2 }
              : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative"
        >
          <GhostIcon
            size={26}
            className="transition-[filter] duration-300 group-hover:invert"
          />
        </motion.div>
        {!open && (
          <motion.span
            className="pointer-events-none absolute inset-0 border border-accent"
            animate={{ opacity: [0, 0.6, 0], scale: [1, 1.4, 1.6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-[179] flex h-[70vh] max-h-[600px] w-[calc(100vw-3rem)] max-w-sm flex-col border border-accent/30 bg-bg shadow-2xl"
            role="dialog"
            aria-label="Rogyy chat"
          >
            <motion.div
              className="h-[2px] origin-left bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.3 }}
              className="flex items-center justify-between border-b border-accent/20 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-8 w-8 items-center justify-center border border-accent/30"
                >
                  <GhostIcon size={18} />
                </motion.div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted">
                    // chat
                  </p>
                  <h3 className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-accent">
                    Rogyy
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (voiceEnabled) stopSpeech();
                    setVoiceEnabled((v) => !v);
                  }}
                  title={
                    voiceEnabled
                      ? 'Disable voice replies'
                      : 'Enable voice replies (ElevenLabs / Speech)'
                  }
                  aria-label="Toggle voice replies"
                  className="text-muted/70 transition-colors hover:text-accent"
                >
                  {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                </button>
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  <motion.span
                    className="h-1.5 w-1.5 bg-green-500"
                    animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  online
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="text-muted/60 transition-opacity duration-150 hover:text-accent hover:opacity-100"
                >
                  <X size={14} strokeWidth={1.5} />
                </button>
              </div>
            </motion.div>

            <div
              ref={listRef}
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
              style={{ touchAction: 'pan-y' }}
            >
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="space-y-3"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted"
                  >
                    hey — i&apos;m rogyy. ask me anything about roger.
                  </motion.p>
                  <div className="flex flex-col gap-2">
                    {STARTER_PROMPTS.map((prompt, idx) => (
                      <motion.button
                        key={prompt}
                        type="button"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + 0.08 * idx, duration: 0.35 }}
                        onClick={() => sendPrompt(prompt)}
                        whileHover={{ x: 4 }}
                        className="border border-accent/20 px-3 py-2 text-left font-mono text-[10px] uppercase tracking-[0.1em] text-muted-light transition-colors hover:border-accent hover:text-accent"
                      >
                        {prompt}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              <AnimatePresence initial={false}>
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <motion.div
                      key={msg.id}
                      layout
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] px-3 py-2 text-[12px] leading-relaxed ${
                          isUser
                            ? 'border border-accent bg-accent text-bg'
                            : 'border border-accent/20 text-accent'
                        }`}
                      >
                        {isUser ? (
                          <span className="whitespace-pre-wrap">{msg.text}</span>
                        ) : (
                          <MarkdownBubble text={msg.text || (streaming ? '…' : '')} />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {streaming && messages[messages.length - 1]?.role === 'user' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="border border-accent/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    <span className="inline-flex gap-1">
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: 0 }}
                      >
                        •
                      </motion.span>
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: 0.15 }}
                      >
                        •
                      </motion.span>
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: 0.3 }}
                      >
                        •
                      </motion.span>
                    </span>
                  </div>
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="border border-red-500/40 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-red-400"
                >
                  // error — try again
                </motion.div>
              )}
            </div>

            <motion.form
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-accent/20 px-3 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ask about roger..."
                disabled={streaming}
                className="flex-1 bg-transparent font-mono text-xs text-accent placeholder:text-muted/60 focus:outline-none disabled:opacity-50"
              />
              <motion.button
                type="submit"
                disabled={streaming || !input.trim()}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-7 w-7 items-center justify-center border border-accent text-accent transition-colors hover:bg-accent hover:text-bg disabled:opacity-30"
                aria-label="Send"
              >
                <Send size={12} />
              </motion.button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
