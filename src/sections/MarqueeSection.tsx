import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const gifUrls = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

const scrollFactor = 0.28;

function useMarqueePosition(sectionRef: React.RefObject<HTMLElement>) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const value = (window.scrollY - top + window.innerHeight) * scrollFactor;
      setOffset(Math.max(value, 0));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionRef]);

  return offset;
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const offset = useMarqueePosition(sectionRef);
  const row1 = useMemo(() => [...gifUrls.slice(0, 11), ...gifUrls.slice(0, 11), ...gifUrls.slice(0, 11)], []);
  const row2 = useMemo(() => [...gifUrls.slice(11), ...gifUrls.slice(11), ...gifUrls.slice(11)], []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#0C0C0C] px-5 pt-24 sm:px-6 sm:pt-32 md:px-10 md:pt-40 pb-10">
      <div className="absolute inset-x-0 top-0 h-36 bg-[radial-gradient(circle,_rgba(255,122,47,0.14),_transparent_46%)] opacity-25 blur-3xl" />
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-4 shadow-[inset_0_0_80px_rgba(0,0,0,0.35)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,122,47,0.12),_transparent_42%)]" />
        <div className="absolute inset-x-10 top-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#FF7A2F] to-transparent opacity-40" />
        <div className="relative space-y-8">
          <div className="grid-cols-[repeat(4,minmax(0,1fr))] mb-8 hidden gap-4 lg:grid">
            {['Visuals', 'Motion', 'Render', 'Brand'].map((tag) => (
              <span key={tag} className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-[#D7E2EA] backdrop-blur-sm">
                {tag}
              </span>
            ))}
          </div>
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0c]/90 p-3 shadow-[inset_0_0_45px_rgba(0,0,0,0.55)]">
            <motion.div animate={{ x: offset * 0.7 }} transition={{ type: 'spring', stiffness: 50, damping: 22 }} className="flex gap-3">
              {row1.map((url, index) => (
                <motion.div
                  key={`${url}-${index}`}
                  className="min-w-[280px] sm:min-w-[320px] md:min-w-[420px] overflow-hidden rounded-2xl border border-white/5 bg-[#0C0C0C] shadow-[0_20px_50px_rgba(0,0,0,0.24)]"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <img src={url} alt="Marquee preview" className="h-[270px] w-full object-cover transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/90 via-transparent to-transparent opacity-70" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0c]/90 p-3 shadow-[inset_0_0_45px_rgba(0,0,0,0.55)]">
            <motion.div animate={{ x: -offset * 0.54 }} transition={{ type: 'spring', stiffness: 50, damping: 22 }} className="flex gap-3">
              {row2.map((url, index) => (
                <motion.div
                  key={`${url}-${index}`}
                  className="min-w-[280px] sm:min-w-[320px] md:min-w-[420px] overflow-hidden rounded-2xl border border-white/5 bg-[#0C0C0C] shadow-[0_20px_50px_rgba(0,0,0,0.24)]"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <img src={url} alt="Marquee preview" className="h-[270px] w-full object-cover transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/90 via-transparent to-transparent opacity-70" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
