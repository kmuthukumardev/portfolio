import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Boxes,
  BrainCircuit,
  Cpu,
  GitMerge,
  Network,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { BentoCard } from '../../components/ui/BentoCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { TechTag } from '../../components/ui/TechTag';

const CATEGORY_ICONS: Record<string, typeof Smartphone> = {
  'core-android': Smartphone,
  'ai-development': BrainCircuit,
  'ai-in-android': Cpu,
  'mobile-security': ShieldCheck,
  architecture: Boxes,
  'networking-data': Network,
  testing: TestTube2,
  'cicd-tools': GitMerge,
  'media-hardware': Wrench,
};

export function ExpertiseSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="expertise"
      className="border-b border-white/[0.08] bg-[#171E26]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Matrix"
          title="Full-Spectrum Android & AI Stack."
          accentWord="Stack."
          description="Filter across core Android engineering, AI-assisted development, on-device vision, security hardening, testing, and hardware SDKs."
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`relative rounded-xl px-4 py-2 font-mono text-xs transition ${
              selectedCategory === 'all'
                ? 'text-[#101419]'
                : 'border border-white/[0.09] bg-[#222A34] text-[#A0A8AE] hover:text-[#F3F1E9]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skill-filter-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#C7F36B]"
              />
            )}
            <span className="relative z-10 font-semibold">All Categories (9)</span>
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative rounded-xl px-3.5 py-2 font-mono text-xs transition ${
                  isSelected
                    ? 'text-[#101419]'
                    : 'border border-white/[0.09] bg-[#222A34] text-[#A0A8AE] hover:text-[#F3F1E9]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#C7F36B]"
                  />
                )}
                <span className="relative z-10 font-medium">{category.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Bento Grid */}
        <motion.div
          layout
          className={`mt-8 grid gap-4 ${
            selectedCategory === 'all' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Smartphone;
              const isHighlighted =
                category.id === 'core-android' || category.id === 'ai-development';

              return (
                <BentoCard
                  key={category.id}
                  layout
                  interactive
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className={`p-6 ${
                    selectedCategory === 'all' && isHighlighted ? 'lg:col-span-1' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-[#171E26] text-[#C7F36B]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#F3F1E9]">
                          {category.name}
                        </h3>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A8AE]">
                          {category.skills.length} Capabilities
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#A0A8AE]">
                    {category.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <TechTag key={skill} label={skill} />
                    ))}
                  </div>

                  {category.evaluating && category.evaluating.length > 0 && (
                    <div className="mt-4 border-t border-dashed border-white/[0.1] pt-3">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#A0A8AE]">
                        Evaluating:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {category.evaluating.map((item) => (
                          <TechTag key={item} label={item} tone="muted" />
                        ))}
                      </div>
                    </div>
                  )}
                </BentoCard>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
