import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  return (
    <div className={`flex flex-wrap gap-0.5 text-base leading-7 text-[#d7e2ea] sm:text-lg ${className}`}>
      {Array.from(text).map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: index * 0.01 }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}
