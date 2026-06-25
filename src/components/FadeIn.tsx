import { motion, Variants } from 'framer-motion';
import { ReactNode } from 'react';

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className = '' }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: 'easeOut' }}
      variants={fadeVariants}
    >
      {children}
    </motion.div>
  );
}
