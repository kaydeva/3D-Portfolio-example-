import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface MagnetProps {
  children: ReactNode;
  className?: string;
}

export function Magnet({ children, className = '' }: MagnetProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
