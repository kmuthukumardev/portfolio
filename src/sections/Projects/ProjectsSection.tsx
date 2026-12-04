import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../../data/projects';
import { BentoCard } from '../../components/ui/BentoCard';
import { Modal } from '../../components/ui/Modal';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { TechTag } from '../../components/ui/TechTag';
import { ProjectMockup } from './ProjectMockups';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] bg-[#171E26]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Systems"
          title="Flagship Android Engineering Showcases."
          accentWord="Showcases."
          description="Original interactive UI concepts illustrating the architecture, hardware integrations, and domains behind each engagement. Select any card to inspect the full case study."
        />

        {/* Asymmetric Bento Project Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {PROJECTS.map((project, index) => {
            const isHeroSpan = index === 0 || index === 3;
            const colSpanClass = isHeroSpan ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <BentoCard
                key={project.id}
                interactive
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.48, delay: index * 0.06 }}
                className={`flex flex-col justify-between p-6 sm:p-7 ${colSpanClass}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#C7F36B]">
                      PROJECT {project.number}
                    </span>
                    <span className="font-mono text-xs text-[#A0A8AE]">{project.company}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F3F1E9]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#A0A8AE]">{project.subtitle}</p>

                  {/* Illustrative UI Composition */}
                  <div className="mt-5">
                    <ProjectMockup type={project.mockupType} />
                    <p className="mt-2 font-mono text-[10px] text-[#A0A8AE]/80">
                      {project.conceptNote}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A0A8AE]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <TechTag key={tech} label={tech} />
                    ))}
                    {project.technologies.length > 6 && (
                      <TechTag
                        label={`+${project.technologies.length - 6} more`}
                        tone="muted"
                      />
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#C7F36B] px-4 py-2 font-display text-xs font-bold text-[#101419] transition hover:brightness-105"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </BentoCard>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <Modal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={
          selectedProject
            ? `PROJECT ${selectedProject.number} · ${selectedProject.company}`
            : undefined
        }
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <TechTag label={selectedProject.role} tone="lime" />
              <TechTag label={selectedProject.period} tone="muted" />
              {selectedProject.products?.map((product) => (
                <TechTag key={product} label={product} />
              ))}
            </div>

            <div>
              <ProjectMockup type={selectedProject.mockupType} expanded />
              <p className="mt-2 font-mono text-[11px] text-[#A0A8AE]">
                {selectedProject.conceptNote}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C7F36B]">
                System Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#F3F1E9]/90 sm:text-base">
                {selectedProject.description}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C7F36B]">
                Engineering Contributions
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.contributions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#A0A8AE]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7F36B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C7F36B]">
                <Layers className="h-3.5 w-3.5" />
                <span>Technical Stack</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <TechTag key={tech} label={tech} />
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
