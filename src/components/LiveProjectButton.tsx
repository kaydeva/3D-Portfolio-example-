import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function LiveProjectButton() {
  return (
    <motion.button
      type="button"
      data-cursor="pointer"
      className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA] bg-transparent px-4 py-2 text-xs uppercase tracking-[0.32em] text-[#D7E2EA] transition duration-300 hover:bg-[#D7E2EA]/10"
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.98 }}
    >
      Live Project
      <ArrowRight size={14} />
    </motion.button>
  );
}
