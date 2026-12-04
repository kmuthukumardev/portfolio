import { PROFILE } from '../../data/profile';
import { BentoCard } from '../../components/ui/BentoCard';
import { SectionHeader } from '../../components/ui/SectionHeader';

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="border-b border-white/[0.08] bg-[#171E26]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeader
              eyebrow="Engineering Mindset"
              title={PROFILE.philosophyHeading}
              accentWord="Engineering."
              description="Six principles that guide architecture decisions, AI collaboration, security reviews, and production reliability."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {PROFILE.philosophyPillars.map((pillar, index) => (
              <BentoCard
                key={pillar.id}
                interactive
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.05 }}
                className="p-6"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#C7F36B]">
                  {pillar.number}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-bold text-[#F3F1E9]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A8AE]">{pillar.summary}</p>
              </BentoCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
