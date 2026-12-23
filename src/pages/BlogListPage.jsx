import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import FilmGrain from '../components/FilmGrain';
import { BLOG_POSTS } from '../data/portfolio';

export default function BlogListPage() {
  const navigate = useNavigate();
  const [selectedTag, setSelectedTag] = useState('All');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const allTags = useMemo(() => {
    const set = new Set();
    BLOG_POSTS.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filtered =
    selectedTag === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.tags?.includes(selectedTag));

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0, 1] }}
      className="min-h-screen px-8 py-16 md:py-24 lg:px-32"
    >
      <FilmGrain />

      <button
        type="button"
        onClick={() => navigate('/')}
        className="mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} />
        back
      </button>

      <div className="mb-6 flex items-center gap-6">
        <h1 className="text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
          BLOG
        </h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0, 1] }}
          className="hidden h-[3px] flex-1 origin-left bg-accent md:block"
        />
      </div>

      <p className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        {BLOG_POSTS.length} posts · thoughts, builds, and lessons learned
      </p>

      <div className="mb-16 flex flex-wrap gap-2">
        {allTags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                active
                  ? 'border-accent bg-accent text-bg'
                  : 'border-accent/20 text-muted-light hover:border-accent hover:text-accent'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="space-y-10">
        {filtered.map((post, idx) => (
          <motion.div
            key={post.slug}
            whileHover={{ x: 6 }}
            transition={{ duration: 0.15 }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <Link
              to={`/blog/${post.slug}`}
              className="group relative block overflow-hidden border-l-[3px] border-accent py-4 pl-8"
            >
              <motion.div
                className="absolute inset-0 origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hoveredIdx === idx ? 1 : 0 }}
                transition={
                  hoveredIdx === idx
                    ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
                }
              />
              <div className="relative z-10">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <motion.p
                    className="font-mono text-[10px] uppercase tracking-[0.2em] md:text-xs"
                    animate={{
                      color:
                        hoveredIdx === idx ? 'rgba(244,244,240,0.5)' : '#8a8a8a',
                    }}
                  >
                    {post.date} · {post.readTime}
                  </motion.p>
                  {post.tags?.map((tag) => (
                    <motion.span
                      key={tag}
                      className="px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em]"
                      animate={{
                        color:
                          hoveredIdx === idx
                            ? 'rgba(244,244,240,0.4)'
                            : '#8a8a8a',
                        borderColor:
                          hoveredIdx === idx
                            ? 'rgba(244,244,240,0.15)'
                            : 'rgba(17,17,17,0.1)',
                      }}
                      style={{ border: '1px solid' }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <motion.h2
                  className="mb-2 text-lg font-bold uppercase tracking-wide md:text-xl"
                  animate={{ color: hoveredIdx === idx ? '#f4f4f0' : '#111111' }}
                >
                  {post.title}
                </motion.h2>
                <motion.p
                  className="mb-3 max-w-2xl text-xs leading-relaxed md:text-sm"
                  animate={{
                    color:
                      hoveredIdx === idx ? 'rgba(244,244,240,0.65)' : '#5c5c5c',
                  }}
                >
                  {post.excerpt}
                </motion.p>
                <motion.span
                  className="font-mono text-[10px] uppercase tracking-[0.2em]"
                  animate={{
                    color: hoveredIdx === idx ? '#f4f4f0' : '#8a8a8a',
                  }}
                >
                  read →
                </motion.span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
