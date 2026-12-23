import { useState } from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { SIDE_QUESTS } from '../data/portfolio';

export default function SideQuests() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section id="sidequests">
      <div className="px-8 py-16 md:py-32 lg:px-32">
        <Reveal>
          <div className="mb-12 flex items-center gap-6 md:mb-24">
            <h2 className="text-2xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
              SIDE QUESTS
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
          {SIDE_QUESTS.map((quest, idx) => (
            <Reveal key={quest.title} delay={0.06 * idx}>
              <motion.div
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ x: 8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="relative cursor-default overflow-hidden border-l-[2px] border-accent py-2 pl-4 pr-2 transition-colors duration-300 hover:border-muted hover:bg-hover-bg md:border-l-[3px] md:py-4 md:pl-8 md:pr-4"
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
                <motion.h3
                  className="relative z-10 mb-1 text-xs font-bold uppercase tracking-wide md:mb-2 md:text-base"
                  animate={{
                    color: hoveredIdx === idx ? '#f4f4f0' : '#111111',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {quest.title}
                </motion.h3>
                <motion.p
                  className="relative z-10 max-w-xl text-[10px] leading-relaxed md:text-sm"
                  animate={{
                    color:
                      hoveredIdx === idx
                        ? 'rgba(244,244,240,0.6)'
                        : '#5c5c5c',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {quest.description}
                </motion.p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
