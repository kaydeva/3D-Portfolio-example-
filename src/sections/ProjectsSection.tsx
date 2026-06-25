import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { motion } from 'framer-motion';

const projects = [
  {
    number: '01',
    category: 'Nextlevel Studio',
    name: 'Nextlevel Studio',
    metadata: 'Client · 2025 · Creative Studio',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    ],
  },
  {
    number: '02',
    category: 'Aura Brand Identity',
    name: 'Aura Brand Identity',
    metadata: 'Client · 2025 · Creative Studio',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    ],
  },
  {
    number: '03',
    category: 'Solaris Digital',
    name: 'Solaris Digital',
    metadata: 'Client · 2025 · Creative Studio',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    ],
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative overflow-hidden rounded-t-[80px] bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
      <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle,_rgba(255,122,47,0.14),_transparent_46%)] opacity-25 blur-3xl" />
      <div className="relative mx-auto max-w-[1280px]">
        <FadeIn>
          <h2 className="hero-heading text-[clamp(3rem,12vw,160px)] font-black uppercase tracking-[-0.04em]">
            Project
          </h2>
        </FadeIn>

        <div className="mt-16 space-y-10">
          {projects.map((project, index) => (
            <FadeIn key={project.name} delay={0.1 * index} className="relative overflow-hidden rounded-[42px] border border-[#D7E2EA] bg-[#0C0C0C]/95 p-4 shadow-[0_40px_120px_-60px_rgba(255,122,47,0.4)] sm:p-6 md:p-8">
              <div className="sticky top-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm uppercase tracking-[0.32em] text-[#D7E2EA]/70">{project.number}</p>
                    <p className="text-xs uppercase tracking-[0.32em] text-[#ffb07a]">{project.category}</p>
                    <h3 className="text-3xl font-black uppercase tracking-[-0.04em] text-white sm:text-4xl">{project.name}</h3>
                  </div>
                  <LiveProjectButton />
                </div>
                <p className="text-sm uppercase tracking-[0.32em] text-[#D7E2EA]/60">{project.metadata}</p>
              </div>

              <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1fr]">
                <div className="space-y-4">
                  <motion.img whileHover={{ scale: 1.03 }} src={project.images[0]} alt="Project detail" className="h-[240px] w-full rounded-[30px] object-cover shadow-[0_30px_90px_-40px_rgba(255,122,47,0.25)]" />
                  <motion.img whileHover={{ scale: 1.03 }} src={project.images[1]} alt="Project detail" className="h-[240px] w-full rounded-[30px] object-cover shadow-[0_30px_90px_-40px_rgba(255,122,47,0.25)]" />
                </div>
                <motion.img whileHover={{ scale: 1.02 }} src={project.images[2]} alt="Project detail" className="h-[520px] w-full rounded-[30px] object-cover shadow-[0_40px_110px_-50px_rgba(255,122,47,0.3)]" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
