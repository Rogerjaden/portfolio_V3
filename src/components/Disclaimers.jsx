import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

export default function Disclaimers() {
  return (
    <div className="px-8 pb-4 pt-6 lg:px-32">
      {PROFILE.disclaimers.map((line, index) => (
        <motion.p
          key={line}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 * index }}
          className="font-mono text-[10px] italic leading-relaxed text-gray-400 md:text-xs"
        >
          {line}
        </motion.p>
      ))}
    </div>
  );
}
