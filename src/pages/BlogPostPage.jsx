import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import FilmGrain from '../components/FilmGrain';
import NotFoundPage from './NotFoundPage';
import { BLOG_POSTS } from '../data/portfolio';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0, 1] }}
      className="min-h-screen px-8 py-16 md:py-24 lg:px-32"
    >
      <FilmGrain />

      <div className="max-w-3xl">
        <Link
          to="/blog"
          className="mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={14} />
          all posts
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {post.date} · {post.readTime}
          </span>
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="border border-accent/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mb-6 text-3xl font-bold uppercase tracking-tight md:text-5xl">
          {post.title}
        </h1>

        <p className="mb-10 border-l-[3px] border-accent pl-6 text-sm leading-relaxed text-muted-light md:text-base">
          {post.excerpt}
        </p>

        <div className="mb-10 h-px w-full bg-accent/15" />

        <div className="space-y-6 text-sm leading-[1.8] text-text md:text-base">
          {post.content.map((block, idx) => (
            <ReactMarkdown
              key={idx}
              remarkPlugins={[remarkGfm]}
              components={{
                h3: ({ children }) => (
                  <h2 className="mt-8 text-lg font-bold uppercase tracking-wide text-accent md:text-xl">
                    {children}
                  </h2>
                ),
                p: ({ children }) => (
                  <p className="leading-[1.8] text-muted-light">{children}</p>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal space-y-2 pl-5 text-muted-light">
                    {children}
                  </ol>
                ),
                code: ({ children }) => (
                  <code className="border border-accent/15 bg-accent/5 px-1.5 py-0.5 font-mono text-xs text-accent">
                    {children}
                  </code>
                ),
              }}
            >
              {block}
            </ReactMarkdown>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
