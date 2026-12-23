import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Reveal from './Reveal';
import { FREELANCE } from '../data/portfolio';

export default function Freelance() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section id="freelance">
      <div className="px-8 py-16 md:py-32 lg:px-32">
        <Reveal>
          <div className="mb-12 flex items-center gap-6 md:mb-24">
            <h2 className="text-2xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              FREELANCE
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

        <div className="space-y-2 md:space-y-6">
          {FREELANCE.map((item, idx) => (
            <Reveal key={item.company} delay={0.06 * idx}>
              <motion.div
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ x: 8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="relative cursor-default overflow-hidden border-l-[2px] border-accent py-2 pl-4 pr-2 md:border-l-[3px] md:py-4 md:pl-8 md:pr-4"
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
                <div className="relative z-10 flex items-start justify-between gap-2 md:gap-4">
                  <div>
                    <motion.h3
                      className="mb-0.5 text-xs font-bold uppercase tracking-wide md:mb-1 md:text-base"
                      animate={{
                        color: hoveredIdx === idx ? '#f4f4f0' : '#111111',
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.company}
                    </motion.h3>
                    <motion.p
                      className="mb-1 font-mono text-[8px] uppercase tracking-[0.15em] md:mb-2 md:text-[10px]"
                      animate={{
                        color:
                          hoveredIdx === idx
                            ? 'rgba(244,244,240,0.5)'
                            : '#8a8a8a',
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.title}
                    </motion.p>
                    <motion.p
                      className="max-w-xl text-[10px] leading-relaxed md:text-sm"
                      animate={{
                        color:
                          hoveredIdx === idx
                            ? 'rgba(244,244,240,0.6)'
                            : '#5c5c5c',
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.description}
                    </motion.p>
                  </div>

                  {item.website && (
                    <motion.a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      animate={{
                        color: hoveredIdx === idx ? '#f4f4f0' : '#111111',
                        borderColor:
                          hoveredIdx === idx
                            ? 'rgba(244,244,240,0.5)'
                            : 'rgba(17,17,17,0.3)',
                        opacity: hoveredIdx === idx ? 1 : 0.6,
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative z-20 mt-1 inline-flex flex-shrink-0 items-center gap-1 border px-2 py-1 text-[8px] font-bold uppercase tracking-[0.15em] transition-transform duration-300 hover:scale-[1.02] md:gap-2 md:px-4 md:py-2 md:text-[10px]"
                    >
                      <ExternalLink size={8} className="md:hidden" />
                      <ExternalLink size={10} className="hidden md:block" />
                      View Work
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
