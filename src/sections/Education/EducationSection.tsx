import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BentoCard } from '../../components/ui/BentoCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { TechTag } from '../../components/ui/TechTag';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-white/[0.08] bg-[#101419] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education"
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PROFILE.education.map((edu, index) => (
            <BentoCard
              key={edu.id}
              interactive
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="flex flex-col justify-between p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <GraduationCap className="h-5 w-5 text-[#C7F36B]" />
                  <TechTag label={edu.score} tone="lime" />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#F3F1E9] sm:text-lg">
                  {edu.degree}
                </h3>
              </div>

              <p className="mt-3 font-mono text-xs text-[#A0A8AE]">
                {edu.institution}, {edu.location}
              </p>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
