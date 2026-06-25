import { motion } from 'framer-motion';

export function ContactButton() {
  return (
    <motion.a
      href="#contact"
      data-cursor="mail"
      className="inline-flex items-center justify-center rounded-full border border-white/10 bg-[linear-gradient(123deg,_#18011F_7%,_#B600A8_37%,_#7621B0_72%,_#BE4C00_100%)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.32em] text-white shadow-[inset_0_0_20px_rgba(255,255,255,0.06)] transition duration-300 hover:opacity-90"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      CONTACT ME
    </motion.a>
  );
}
