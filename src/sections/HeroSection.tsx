import { motion } from 'framer-motion';
import { ArrowRight, Mail, Monitor, Sparkles } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';

const navItems = [
  { label: 'About', icon: ArrowRight, href: '#about' },
  { label: 'Price', icon: Sparkles, href: '#services' },
  { label: 'Projects', icon: Monitor, href: '#projects' },
  { label: 'Contact', icon: Mail, href: '#contact' },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#0C0C0C] px-6 pt-6 md:px-10 md:pt-8">
      <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_center,_rgba(255,122,47,0.18),_transparent_38%)] opacity-30" />
      <div className="relative z-10 flex min-h-screen flex-col justify-between">
        <FadeIn>
          <nav className="flex flex-wrap items-center justify-between gap-3 text-[#D7E2EA] text-sm uppercase tracking-[0.32em] md:text-lg lg:text-[1.4rem]">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-cursor="pointer"
                className="group inline-flex items-center gap-2 opacity-90 transition duration-200 hover:opacity-70"
              >
                <item.icon size={16} className="hidden sm:inline-block" />
                <span>{item.label}</span>
                <span className="block h-[1px] w-0 bg-[#ff7a2f] transition-all duration-300 group-hover:w-6" />
              </a>
            ))}
          </nav>
        </FadeIn>

        <div className="relative z-30 mx-auto flex w-full flex-col items-center justify-start gap-10 py-8 text-center overflow-visible">
          <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_center,_rgba(255,144,66,0.14),_transparent_55%)]" />
          <FadeIn delay={0.15}>
            <div className="mb-6 w-full">
              <p className="text-xs uppercase tracking-[0.48em] text-[#D7E2EA]/50">Portfolio of John — 3D Creator</p>
              <motion.h1
                className="hero-heading mt-6 w-full whitespace-nowrap text-[clamp(4.5rem,9vw,8.5rem)] font-black uppercase tracking-[-0.04em]"
                style={{ whiteSpace: 'nowrap' }}
                initial={{ scale: 1, y: 0 }}
                whileInView={{ scale: 0.97, y: -10 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              >
                HI, I'M JOHN
              </motion.h1>
            </div>
          </FadeIn>

          <Magnet className="relative mx-auto">
            <FadeIn delay={0.6} className="relative flex justify-center">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[360px] bg-[radial-gradient(circle,_rgba(255,122,47,0.24),_transparent_45%)] blur-3xl" />
              <motion.img
                src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
                alt="Hero portrait"
                className="relative z-10 max-h-[320px] w-auto max-w-[88vw] object-contain transition duration-700 hover:scale-[1.02] sm:max-h-[420px] sm:max-w-[300px] md:max-h-[500px] md:max-w-[380px] lg:max-h-[540px] lg:max-w-[420px]"
                whileHover={{ scale: 1.02 }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[220px] bg-[radial-gradient(circle,_rgba(255,122,47,0.16),_transparent_48%)] blur-3xl" />
            </FadeIn>
          </Magnet>

          <div className="mt-10 flex w-full flex-col gap-6">
            <FadeIn delay={0.35} className="mx-auto max-w-[680px] text-center text-sm font-light uppercase tracking-[0.24em] text-[#D7E2EA] md:text-base">
              A 3D CREATOR DRIVEN BY CRAFTING STRIKING AND UNFORGETTABLE PROJECTS.
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="flex w-full justify-end">
                <ContactButton />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1/2 bg-[radial-gradient(circle,_rgba(255,122,47,0.22),_transparent_42%)] blur-3xl" />
    </section>
  );
}
