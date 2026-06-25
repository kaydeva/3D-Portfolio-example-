import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';

const cornerImages = [
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
];

export function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen overflow-hidden px-5 py-20 sm:px-8 md:px-10">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,_rgba(255,178,122,0.06),_transparent_36%)]" />
      <div className="absolute left-4 top-16 hidden h-28 w-28 rounded-full bg-[#ff7a2f]/10 blur-3xl md:block" />
      <div className="absolute left-8 bottom-24 hidden h-36 w-36 rounded-full bg-[#ff7a2f]/10 blur-3xl md:block" />
      <div className="absolute right-8 top-24 hidden h-32 w-32 rounded-full bg-[#ff7a2f]/10 blur-3xl md:block" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10">
        <FadeIn>
          <h2 className="hero-heading text-[clamp(3rem,12vw,160px)] font-black uppercase tracking-[-0.04em]">
            About me
          </h2>
        </FadeIn>

        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[#0C0C0C]/80 p-8 shadow-[0_40px_110px_-70px_rgba(255,122,47,0.45)] md:grid md:grid-cols-[1fr_1.1fr] md:gap-10">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              {['3D Artist', 'Motion Designer', 'Brand Collaborator'].map((role) => (
                <span key={role} className="rounded-full border border-[#ff7a2f]/20 bg-[#ff7a2f]/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#FFD2A2]">
                  {role}
                </span>
              ))}
            </div>
            <FadeIn delay={0.2}>
              <div className="space-y-6 rounded-[32px] border border-white/10 bg-[#111111]/80 p-8 backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.35em] text-[#D7E2EA]/70">Open for collaborations — 2026</p>
                <AnimatedText text="I design immersive 3D visuals, cinematic motion experiences, and bold brand narratives. My work blends sculptural lighting, polished detail, and memorable storytelling to create assets that feel premium, futuristic, and unmistakably human." />
                <p className="text-base leading-8 text-[#D7E2EA]/85">
                  I help startups, studios, and creative teams transform concept into standout digital presence with high-end 3D visuals and motion-led narratives.
                  <span className="relative whitespace-nowrap text-[#FFB07A]"> <strong className="border-b border-[#FF7A2F]">visual systems</strong> </span> that feel cinematic and crafted.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-2">
            <FadeIn delay={0.1} className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111111]/80 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
              <img src={cornerImages[0]} alt="Moon icon" className="h-48 w-full rounded-[28px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.15} className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111111]/80 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
              <img src={cornerImages[2]} alt="Lego icon" className="h-48 w-full rounded-[28px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.2} className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111111]/80 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
              <img src={cornerImages[1]} alt="Bottom left accent" className="h-48 w-full rounded-[28px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.25} className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111111]/80 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
              <img src={cornerImages[3]} alt="Bottom right accent" className="h-48 w-full rounded-[28px] object-cover" />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
