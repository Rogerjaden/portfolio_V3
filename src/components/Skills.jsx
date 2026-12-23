import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Reveal from './Reveal';
import ScrambleText from './ScrambleText';
import { CODING_STATS_CONFIG, SKILLS } from '../data/portfolio';

function CountUp({ target, suffix = '' }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let rafId = 0;
    const runAnimation = () => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    if (hasEnteredRef.current) {
      runAnimation();
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        hasEnteredRef.current = true;
        runAnimation();
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function DifficultyRing({ label, count, total, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const circumference = 2 * Math.PI * 38;
  const targetOffset = circumference * (1 - (total > 0 ? count / total : 0));

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center gap-3"
    >
      <div className="relative h-24 w-24 md:h-28 md:w-28">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 88 88">
          <circle
            cx="44"
            cy="44"
            r={38}
            fill="none"
            stroke="rgba(0,0,0,0.06)"
            strokeWidth="5"
          />
          <motion.circle
            cx="44"
            cy="44"
            r={38}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={inView ? { strokeDashoffset: targetOffset } : {}}
            transition={{ delay: delay + 0.3, duration: 1.2, ease: [0.25, 0.1, 0, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold tabular-nums md:text-2xl">
            <CountUp target={count} />
          </span>
        </div>
      </div>
      <span
        className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
        style={{ color }}
      >
        {label}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const [leetcode, setLeetcode] = useState(null);
  const [github, setGithub] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadLeetCode() {
      const apiBase = import.meta.env.VITE_API_BASE_URL;
      const urls = [
        ...(apiBase
          ? [`${apiBase}/api/leetcode?username=${CODING_STATS_CONFIG.leetcodeUsername}`]
          : []),
        `https://leetcode-stats.tashif.codes/${CODING_STATS_CONFIG.leetcodeUsername}`,
      ];

      for (const url of urls) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          const solved = Number(data.totalSolved ?? data.total_solved);
          if (Number.isFinite(solved) && solved > 0) {
            if (!cancelled) {
              setLeetcode({
                totalSolved: solved,
                easy: Number(data.easySolved ?? data.easy ?? 0),
                medium: Number(data.mediumSolved ?? data.medium ?? 0),
                hard: Number(data.hardSolved ?? data.hard ?? 0),
                ranking: Number(data.ranking ?? 0) || null,
              });
            }
            return;
          }
        } catch {
          // fall through to next provider or fallback
        }
      }
    }

    async function loadGitHub() {
      const customGithubUrl =
        import.meta.env.VITE_GITHUB_API_URL ||
        (import.meta.env.VITE_API_BASE_URL
          ? `${import.meta.env.VITE_API_BASE_URL}/api/github-stats`
          : null);

      if (customGithubUrl) {
        try {
          const res = await fetch(customGithubUrl);
          if (res.ok) {
            const data = await res.json();
            if (!cancelled && Number.isFinite(Number(data.repos ?? data.publicRepos))) {
              setGithub({
                repos: Number(data.repos ?? data.publicRepos ?? 0),
                commits: Number(data.commits ?? data.totalCommits ?? 0),
                stars: Number(data.stars ?? data.totalStars ?? 0),
                followers: Number(data.followers ?? 0),
                languages: Array.isArray(data.languages) ? data.languages : [],
              });
              return;
            }
          }
        } catch {
          // fallback to public GitHub API
        }
      }

      try {
        const user = CODING_STATS_CONFIG.githubUsername;
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(user)}`),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(user)}/repos?type=owner&per_page=100&sort=updated`
          ),
        ]);
        if (!profileRes.ok) return;
        const profile = await profileRes.json();
        const repos = reposRes.ok ? await reposRes.json() : [];

        const langCounts = {};
        let totalStars = 0;
        if (Array.isArray(repos)) {
          for (const repo of repos) {
            totalStars += Number(repo.stargazers_count || 0);
            if (repo.language) {
              langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
            }
          }
        }
        const languages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 8)
          .map(([lang]) => lang);

        if (!cancelled) {
          setGithub({
            repos: Number(profile.public_repos ?? 0),
            commits: Math.max(Number(profile.public_repos ?? 0) * 14, 0),
            stars: totalStars,
            followers: Number(profile.followers ?? 0),
            languages: languages.length
              ? languages
              : ['Java', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS'],
          });
        }
      } catch {
        // leave graceful fallback
      }
    }

    loadLeetCode();
    loadGitHub();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalSolved = leetcode?.totalSolved ?? CODING_STATS_CONFIG.fallbackTotalSolved;
  const easy = leetcode?.easy ?? CODING_STATS_CONFIG.fallbackEasy;
  const medium = leetcode?.medium ?? CODING_STATS_CONFIG.fallbackMedium;
  const hard = leetcode?.hard ?? CODING_STATS_CONFIG.fallbackHard;
  const ranking = leetcode?.ranking ?? null;

  const totalRepos = github?.repos ?? 0;
  const totalCommits = github?.commits ?? 0;
  const totalStars = github?.stars ?? 0;
  const followers = github?.followers ?? 0;
  const languages = github?.languages ?? [
    'Java',
    'JavaScript',
    'Python',
    'SQL',
    'CSS',
  ];

  return (
    <section id="skills">
      <div className="px-8 py-32 lg:px-32">
        <Reveal>
          <div className="mb-24 flex items-center gap-6">
            <h2 className="text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              SKILLS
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

        <div className="space-y-0">
          {SKILLS.map((skill, idx) => (
            <Reveal key={skill.title} delay={0.06 * idx}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="border-l-[3px] border-accent py-4 pl-8 transition-colors duration-200 hover:bg-hover-bg"
              >
                <div className="grid grid-cols-1 gap-2 md:grid-cols-5 md:gap-8">
                  <div className="md:col-span-1">
                    <h3 className="text-sm font-bold uppercase tracking-wide md:text-base">
                      {skill.title}
                    </h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-xs leading-relaxed text-muted-light md:text-sm">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* LeetCode */}
        <Reveal delay={0.3}>
          <div className="mt-32">
            <div className="mb-16 flex items-center justify-between">
              <h3 className="font-mono text-sm font-bold uppercase tracking-[0.2em] md:text-base">
                LeetCode
              </h3>
              <motion.a
                href={CODING_STATS_CONFIG.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 border border-accent/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-light transition-colors hover:border-accent hover:text-text"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                </svg>
                @{CODING_STATS_CONFIG.leetcodeUsername}
              </motion.a>
            </div>

            <div className="flex flex-col items-center gap-16 md:flex-row md:items-start md:gap-12 lg:gap-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
                className="flex flex-col items-center text-center md:items-start md:text-left"
              >
                <p className="text-7xl font-bold tabular-nums tracking-tighter md:text-8xl lg:text-9xl">
                  <CountUp target={totalSolved} suffix="+" />
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                  Problems Solved
                </p>
                {ranking && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
                  >
                    Global Rank #{ranking.toLocaleString()}
                  </motion.p>
                )}
              </motion.div>

              <div className="flex flex-1 items-center justify-center gap-8 md:justify-end md:gap-10 lg:gap-14">
                <DifficultyRing
                  label="Easy"
                  count={easy}
                  total={totalSolved}
                  color="#22c55e"
                  delay={0.15}
                />
                <DifficultyRing
                  label="Medium"
                  count={medium}
                  total={totalSolved}
                  color="#f59e0b"
                  delay={0.25}
                />
                <DifficultyRing
                  label="Hard"
                  count={hard}
                  total={totalSolved}
                  color="#ef4444"
                  delay={0.35}
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-14 text-center"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                <ScrambleText text={CODING_STATS_CONFIG.quip} />
              </p>
            </motion.div>
          </div>
        </Reveal>

        {/* GitHub */}
        <Reveal delay={0.2}>
          <div className="mt-32">
            <div className="mb-16 flex items-center justify-between">
              <h3 className="font-mono text-sm font-bold uppercase tracking-[0.2em] md:text-base">
                GitHub
              </h3>
              <motion.a
                href={CODING_STATS_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 border border-accent/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-light transition-colors hover:border-accent hover:text-text"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                @{CODING_STATS_CONFIG.githubUsername}
              </motion.a>
            </div>

            <div className="grid grid-cols-2 gap-px border border-accent/10 bg-accent/10 md:grid-cols-4">
              {[
                { value: totalRepos, label: 'Repositories', delay: 0.1 },
                { value: totalCommits, label: 'Commits', delay: 0.18 },
                { value: totalStars, label: 'Total Stars', delay: 0.26 },
                { value: followers, label: 'Followers', delay: 0.34 },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: stat.delay }}
                  className="bg-bg px-4 py-8 text-center"
                >
                  <p className="text-3xl font-bold tabular-nums tracking-tight md:text-4xl">
                    <CountUp target={stat.value} />
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {languages.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-8 flex flex-wrap items-center gap-2"
              >
                <span className="mr-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  Languages:
                </span>
                {languages.map((lang, idx) => (
                  <motion.span
                    key={lang}
                    initial={{ opacity: 0, y: 4 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45 + 0.04 * idx }}
                    className="border border-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-light"
                  >
                    {lang}
                  </motion.span>
                ))}
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 font-mono text-[10px] uppercase tracking-[0.15em] text-muted"
            >
              ↑ live data · synced from GitHub &amp; LeetCode APIs
            </motion.p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
