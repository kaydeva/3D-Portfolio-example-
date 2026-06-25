import { useEffect, useRef } from 'react';

export function ScrollProgress() {
  const thumbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!thumbRef.current) return;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? window.scrollY / height : 0;
      thumbRef.current.style.width = `${Math.min(Math.max(progress * 100, 0), 100)}%`;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scrollbar-track">
      <div ref={thumbRef} className="scrollbar-thumb" />
    </div>
  );
}
