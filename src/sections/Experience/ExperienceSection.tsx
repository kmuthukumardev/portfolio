import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Building2, Calendar, ChevronDown, MapPin } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '../../data/experience';
import { BentoCard } from '../../components/ui/BentoCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { TechTag } from '../../components/ui/TechTag';

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE_ENTRIES[0].id);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const toggleEntry = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="experience" className="border-b border-white/[0.08] bg-[#101419] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career Chronology · 4.8 Years"
          title="Production Android Across Domains."
          accentWord="Domains."
          description="Reverse-chronological timeline spanning enterprise retail POS ecosystems, automotive infotainment, AI-assisted industrial vision, and real-time social streaming."
        />

        <div ref={timelineRef} className="relative mt-14 pl-6 sm:pl-10">
          {/* Static background rail */}
          <div
            className="absolute bottom-2 left-2 top-2 w-px bg-white/[0.1] sm:left-4"
            aria-hidden="true"
          />
          {/* Scroll-driven active lime rail */}
          <motion.div
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute bottom-2 left-2 top-2 w-px bg-[#C7F36B] sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {EXPERIENCE_ENTRIES.map((entry, index) => {
              const isExpanded = expandedId === entry.id;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="relative"
                >
                  {/* Timeline indicator node */}
                  <span
                    className={`absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 transition sm:-left-[30px] ${
                      isExpanded
                        ? 'border-[#C7F36B] bg-[#C7F36B] shadow-glow'
                        : 'border-[#C7F36B]/70 bg-[#101419]'
                    }`}
                    aria-hidden="true"
                  />

                  <BentoCard
                    interactive
                    className={`overflow-hidden transition-colors ${
                      isExpanded ? 'border-[#C7F36B]/30 bg-[#222A34]' : 'bg-[#171E26]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleEntry(entry.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#C7F36B]">
                            <Calendar className="h-3.5 w-3.5" />
                            {entry.period}
                          </span>
                          {entry.periodBadge && (
                            <TechTag label={entry.periodBadge} tone="lime" />
                          )}
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A0A8AE]">
                            <MapPin className="h-3 w-3" />
                            {entry.location}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-[#F3F1E9] sm:text-2xl">
                          {entry.role}{' '}
                          <span className="font-normal text-[#A0A8AE]">— {entry.company}</span>
                        </h3>

                        <div className="flex flex-wrap items-center gap-2 text-sm text-[#F3F1E9]/90">
                          <Building2 className="h-4 w-4 text-[#C7F36B]" />
                          <span className="font-medium">Project: {entry.project}</span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-2 self-start rounded-xl border border-white/[0.09] bg-[#101419]/70 px-3 py-1.5 font-mono text-xs text-[#A0A8AE]">
                        <span>{isExpanded ? 'Hide Details' : 'Expand'}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#C7F36B] transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-white/[0.08]"
                        >
                          <div className="space-y-5 p-6 pt-5">
                            <p className="text-sm leading-relaxed text-[#A0A8AE] sm:text-base">
                              {entry.summary}
                            </p>

                            <ul className="space-y-2.5">
                              {entry.highlights.map((bullet, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-[#F3F1E9]/90"
                                >
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7F36B]"
                                    aria-hidden="true"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {entry.technologies.map((tech) => (
                                <TechTag key={tech} label={tech} />
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </BentoCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
