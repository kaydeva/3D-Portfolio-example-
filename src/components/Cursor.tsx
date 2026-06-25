import { ArrowRight, Eye, Mail, Play } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const iconMap = {
  pointer: <ArrowRight size={14} color="white" />,
  mail: <Mail size={14} color="white" />,
  play: <Play size={14} color="white" />,
  view: <Eye size={14} color="white" />,
};

type CursorType = keyof typeof iconMap | 'default';

export function Cursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });
  const [type, setType] = useState<CursorType>('default');
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setActive(true);
    };

    const handleLeave = () => setActive(false);

    document.addEventListener('pointermove', handleMove);
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const listeners: Array<() => void> = [];
    const setCursorType = (cursorType: CursorType) => () => setType(cursorType);

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-cursor]'));
    elements.forEach((element) => {
      const typeKey = (element.dataset.cursor as CursorType) || 'default';
      const enter = setCursorType(typeKey);
      const leave = () => setType('default');
      element.addEventListener('pointerenter', enter);
      element.addEventListener('pointerleave', leave);
      listeners.push(() => element.removeEventListener('pointerenter', enter));
      listeners.push(() => element.removeEventListener('pointerleave', leave));
    });

    return () => listeners.forEach((remove) => remove());
  }, []);

  return (
    <>
      <motion.div
        className="cursor-ring"
        style={{ translateX: springX, translateY: springY, scale: active ? 1.05 : 0.8, opacity: active ? 1 : 0 }}
      />
      <motion.div
        className="cursor-dot"
        style={{ translateX: springX, translateY: springY, scale: active ? 1 : 0.85, opacity: active ? 1 : 0 }}
      />
      {type !== 'default' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#ff6a1a]/90 text-white"
          style={{ transform: `translate3d(${springX.get()}px, ${springY.get()}px, 0) translate(-50%, -50%)` }}
        >
          {iconMap[type]}
        </motion.div>
      ) : null}
    </>
  );
}
