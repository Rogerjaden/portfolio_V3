import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal';
import { BLOG_POSTS } from '../data/portfolio';

export default function Blog() {
  const navigate = useNavigate();
  const posts = BLOG_POSTS.slice(0, 3);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [exiting, setExiting] = useState(false);

  const handleLinkClick = useCallback(
    (event, to) => {
      if (window.innerWidth >= 768) return;
      event.preventDefault();
      setExiting(true);
      setTimeout(() => navigate(to), 350);
    },
    [navigate]
  );

  return (
    <section id="blog">
      <motion.div
        className="px-8 py-32 lg:px-32"
        animate={exiting ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Reveal>
          <div className="mb-24 flex items-center gap-6">
            <h2 className="text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              BLOG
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

        <div className="space-y-12">
          <AnimatePresence>
            {posts.map((post, idx) => (
              <Reveal key={post.slug} delay={0.08 * idx}>
                <motion.div
                  layout
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.15 }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    onClick={(e) => handleLinkClick(e, `/blog/${post.slug}`)}
                    className="group relative block overflow-hidden border-l-[3px] border-accent py-3 pl-8"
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
                              hoveredIdx === idx
                                ? 'rgba(244,244,240,0.5)'
                                : '#8a8a8a',
                          }}
                          transition={{ duration: 0.3 }}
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
                            transition={{ duration: 0.3 }}
                            style={{ border: '1px solid' }}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                      <motion.h3
                        className="mb-2 text-base font-bold uppercase tracking-wide md:text-lg"
                        animate={{
                          color: hoveredIdx === idx ? '#f4f4f0' : '#111111',
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {post.title}
                      </motion.h3>
                      <motion.p
                        className="max-w-xl text-xs leading-relaxed md:text-sm"
                        animate={{
                          color:
                            hoveredIdx === idx
                              ? 'rgba(244,244,240,0.6)'
                              : '#5c5c5c',
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {post.excerpt}
                      </motion.p>
                    </div>
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </AnimatePresence>
        </div>

        <Reveal delay={0.3}>
          <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.15 }} className="mt-12 inline-block">
            <Link
              to="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="inline-block font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent-color"
            >
              show all posts →
            </Link>
          </motion.div>
        </Reveal>
      </motion.div>
    </section>
  );
}
