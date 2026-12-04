import { motion } from 'framer-motion';
import { Bot, Cpu, Layers, ShieldAlert, Smartphone, Workflow } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BentoCard } from '../../components/ui/BentoCard';
import { PortraitAvatar } from '../../components/ui/PortraitAvatar';
import { SectionHeader } from '../../components/ui/SectionHeader';

const PILLAR_ICONS = [Smartphone, Bot, Workflow, ShieldAlert, Cpu, Layers];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.08] bg-[#171E26]/45 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About & Identity"
          title={PROFILE.aboutHeading}
          accentWord="Smarter."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative + Portrait Bento Column */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-sm lg:mx-0 lg:max-w-none"
            >
              <PortraitAvatar variant="card" />
            </motion.div>

            <BentoCard
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="p-6 sm:p-7"
            >
              <div className="space-y-4 text-sm leading-relaxed text-[#A0A8AE] sm:text-base">
                {PROFILE.aboutSummary.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === PROFILE.aboutSummary.length - 1
                        ? 'border-l-2 border-[#C7F36B] pl-4 font-medium text-[#F3F1E9]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </BentoCard>
          </div>

          {/* Right Asymmetric Bento Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PROFILE.aboutPillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              const isWide = pillar.span === 'wide';

              return (
                <BentoCard
                  key={pillar.id}
                  interactive
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`flex flex-col justify-between p-6 ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-[#171E26] text-[#C7F36B]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A8AE]">
                      {pillar.tag}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-lg font-bold text-[#F3F1E9]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A0A8AE]">
                      {pillar.description}
                    </p>
                  </div>
                </BentoCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
