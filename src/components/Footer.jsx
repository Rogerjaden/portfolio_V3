import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer id="footer">
      <div className="px-8 pb-16 pt-4 lg:px-32">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0, 1] }}
          className="mb-12 h-px origin-left bg-accent/10"
        />
        <Reveal>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:text-xs">
            DESIGNED, BUILT &amp; ITERATED WITH INTENTION. LESS TALK. MORE SHIPPING.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:text-xs">
            © {new Date().getFullYear()} {PROFILE.firstName} {PROFILE.lastName}. ALL RIGHTS RESERVED.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
