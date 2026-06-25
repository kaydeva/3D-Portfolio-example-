import { Briefcase, Box, Camera, Globe, Sparkles } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

const services = [
  {
    icon: Box,
    title: 'Brand Assets',
    description: '3D product visuals, brand ecosystems, and hero imagery with cinematic polish.',
    tags: ['Concept', '3D Rendering', 'Motion'],
  },
  {
    icon: Camera,
    title: 'Motion Design',
    description: 'Dynamic loops, product stories, and launch films with rich lighting and tempo.',
    tags: ['Animation', 'Cinematics', 'Storytelling'],
  },
  {
    icon: Sparkles,
    title: 'Creative Direction',
    description: 'From moodboards to full creative systems, I shape visionary campaigns and worlds.',
    tags: ['Strategy', 'Art Direction', 'Experience'],
  },
  {
    icon: Globe,
    title: 'Digital Experiences',
    description: 'Interactive visuals, immersive landing pages, and rich brand storytelling online.',
    tags: ['Web', 'XR', 'Launch'],
  },
  {
    icon: Briefcase,
    title: 'Collaborations',
    description: 'Partnering with studios, agencies, and visionary founders to bring premium work to life.',
    tags: ['Studio', 'Campaign', 'Client'],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden rounded-t-[80px] bg-[#F8F8F8] px-5 py-16 text-[#071118] sm:px-8 md:px-10 lg:py-24">
      <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle,_rgba(255,158,45,0.12),_transparent_45%)]" />
      <div className="relative mx-auto max-w-[1260px]">
        <FadeIn>
          <h2 className="text-[clamp(3rem,12vw,160px)] font-black uppercase tracking-[-0.04em] text-[#111111]">
            Services
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.title} delay={0.1 * index} className="group rounded-[32px] border border-[#111111]/10 bg-white/90 p-6 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.18)] transition hover:border-[#ff7a2f]/40 hover:shadow-[0_35px_100px_-50px_rgba(255,122,47,0.18)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#ff7a2f]/10 text-[#ff7a2f] shadow-[inset_0_0_18px_rgba(255,122,47,0.12)]">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-[#858a92]">0{index + 1}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#071118]">{service.title}</h3>
                  </div>
                </div>
                <p className="mt-6 text-base leading-8 text-[#4f5360] transition duration-300 group-hover:text-[#1c1f27]">
                  {service.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#111111]/10 bg-[#111111]/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#5b6170]">
                      {tag}
                    </span>
                  ))}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
