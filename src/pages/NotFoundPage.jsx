import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          Error 404
        </p>
        <h1 className="mb-2 text-[clamp(4rem,15vw,10rem)] font-bold leading-none tracking-tighter">
          404
        </h1>
        <p className="mb-12 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          This page doesn&apos;t exist. Yet.
        </p>
        <Link to="/">
          <motion.span
            whileHover={{ x: -4 }}
            className="inline-block border border-accent px-8 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:bg-accent hover:text-bg"
          >
            ← Back home
          </motion.span>
        </Link>
      </motion.div>
    </div>
  );
}
