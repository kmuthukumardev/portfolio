import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FlaskConical,
  GitBranch,
  Layers,
  Sparkles,
  TerminalSquare,
  Workflow,
} from 'lucide-react';
import { AI_ENGINEERING } from '../../data/aiDevelopment';
import { BentoCard } from '../../components/ui/BentoCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { TechTag } from '../../components/ui/TechTag';

export function AIEngineeringSection() {
  const [activeStageId, setActiveStageId] = useState<string>(
    AI_ENGINEERING.workflowStages[0].id
  );
  const [mcpFilter, setMcpFilter] = useState<'ALL' | 'MCP Context' | 'Agentic Technique'>('ALL');

  const activeStage =
    AI_ENGINEERING.workflowStages.find((stage) => stage.id === activeStageId) ??
    AI_ENGINEERING.workflowStages[0];

  const filteredMcp =
    mcpFilter === 'ALL'
      ? AI_ENGINEERING.mcpCapabilities
      : AI_ENGINEERING.mcpCapabilities.filter((item) => item.category === mcpFilter);

  return (
    <section id="ai-engineering" className="border-b border-white/[0.08] bg-[#101419] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="AI-Powered Engineering"
          title={AI_ENGINEERING.heading}
          accentWord="AI-Assisted."
          description="Integrating AI coding agents, Model Context Protocol (MCP) servers, and agentic workflows directly into disciplined Clean Architecture Android delivery."
        />

        {/* AI Tools Strip */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {AI_ENGINEERING.tools.map((tool, index) => (
            <BentoCard
              key={tool.name}
              interactive
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-4"
            >
              <div className="flex items-center gap-2 text-[#C7F36B]">
                <TerminalSquare className="h-4 w-4" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                  Tool 0{index + 1}
                </span>
              </div>
              <p className="mt-2 font-display text-base font-bold text-[#F3F1E9]">{tool.name}</p>
              <p className="mt-1 text-xs text-[#A0A8AE]">{tool.role}</p>
            </BentoCard>
          ))}
        </div>

        {/* Interactive 10-Stage Engineering Workflow */}
        <BentoCard className="mt-8 overflow-hidden p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7F36B]">
                Interactive Pipeline · Select Any Stage
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F3F1E9] sm:text-2xl">
                End-to-End AI-Assisted Android Delivery Flow
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/[0.1] bg-[#171E26] px-3 py-1.5 font-mono text-xs text-[#A0A8AE]">
              <Workflow className="h-3.5 w-3.5 text-[#C7F36B]" />
              10 Clean Architecture Checkpoints
            </span>
          </div>

          {/* Pipeline selector nodes */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {AI_ENGINEERING.workflowStages.map((stage, index) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`group relative flex flex-col items-start rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-[#C7F36B]/60 bg-[#C7F36B]/12'
                      : 'border-white/[0.08] bg-[#171E26]/80 hover:border-white/25 hover:bg-[#293440]/60'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-[10px] font-semibold ${
                        isSelected ? 'text-[#C7F36B]' : 'text-[#A0A8AE]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    {index < AI_ENGINEERING.workflowStages.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-[#A0A8AE]/50" aria-hidden="true" />
                    )}
                  </div>
                  <span
                    className={`mt-1.5 font-display text-xs font-semibold leading-snug sm:text-sm ${
                      isSelected ? 'text-[#F3F1E9]' : 'text-[#F3F1E9]/85'
                    }`}
                  >
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stage Inspector */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-6 grid gap-4 rounded-2xl border border-white/[0.09] bg-[#171E26] p-5 sm:p-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <TechTag label={`STAGE ${activeStage.step}`} tone="lime" />
                  <TechTag label={activeStage.layer} tone="muted" />
                </div>
                <h4 className="mt-3 font-display text-xl font-bold text-[#F3F1E9]">
                  {activeStage.label}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A8AE]">
                  {activeStage.description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-xl border border-white/[0.08] bg-[#222A34] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F3F1E9]">
                    <Layers className="h-3.5 w-3.5 text-[#C7F36B]" />
                    <span>Engineering Judgment</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A8AE]">
                    {activeStage.humanFocus}
                  </p>
                </div>

                <div className="rounded-xl border border-[#C7F36B]/20 bg-[#101419]/80 p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#C7F36B]">
                    <Bot className="h-3.5 w-3.5" />
                    <span>AI Agent Role</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A8AE]">
                    {activeStage.aiRole}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </BentoCard>

        {/* Subsection: MCP & Agentic Context + Qualitative Comparison */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* MCP & Agentic Context */}
          <BentoCard className="p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C7F36B]">
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>Model Context Protocol &amp; Agentic Practices</span>
                </div>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F3F1E9]">
                  Grounded in Real Project Context
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'MCP Context', 'Agentic Technique'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setMcpFilter(tab)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
                      mcpFilter === tab
                        ? 'bg-[#C7F36B] font-semibold text-[#101419]'
                        : 'border border-white/[0.08] bg-[#171E26] text-[#A0A8AE] hover:text-[#F3F1E9]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {filteredMcp.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/[0.08] bg-[#171E26]/90 p-4 transition hover:border-[#C7F36B]/30"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-[#F3F1E9]">{item.title}</h4>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#C7F36B]">
                      {item.category === 'MCP Context' ? 'MCP' : 'Agentic'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A0A8AE]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Traditional vs AI-Assisted Qualitative Comparison */}
          <BentoCard className="p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C7F36B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Workflow Shift</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#F3F1E9]">
              Repetitive Tasks vs. AI-Assisted Flow
            </h3>

            <div className="mt-5 space-y-3.5">
              {AI_ENGINEERING.workflowComparison.map((row) => (
                <div
                  key={row.id}
                  className="rounded-xl border border-white/[0.08] bg-[#171E26] p-4"
                >
                  <p className="font-display text-sm font-bold text-[#F3F1E9]">{row.task}</p>
                  <div className="mt-2.5 grid gap-2 text-xs leading-relaxed">
                    <div className="rounded-lg bg-[#101419]/80 px-3 py-2 text-[#A0A8AE]">
                      <span className="font-mono text-[10px] uppercase text-white/50">
                        Traditional:{' '}
                      </span>
                      {row.traditional}
                    </div>
                    <div className="rounded-lg border border-[#C7F36B]/20 bg-[#C7F36B]/[0.06] px-3 py-2 text-[#F3F1E9]/90">
                      <span className="font-mono text-[10px] uppercase text-[#C7F36B]">
                        AI-Assisted:{' '}
                      </span>
                      {row.aiAssisted}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>

        {/* Subsection: Exploring What's Next in Android AI */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7F36B]">
                Production vs. R&amp;D Clarity
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F3F1E9] sm:text-3xl">
                {AI_ENGINEERING.nextInAndroidAi.heading}
              </h3>
            </div>
            <p className="font-mono text-xs text-[#A0A8AE]">
              Hands-on production AI separated from technologies under active evaluation
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Implemented / Hands-On */}
            <BentoCard className="border-[#C7F36B]/25 bg-[#171E26] p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#C7F36B]" />
                  <h4 className="font-display text-lg font-bold text-[#F3F1E9]">
                    Implemented / Hands-On
                  </h4>
                </div>
                <TechTag label="PRODUCTION" tone="lime" />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {AI_ENGINEERING.nextInAndroidAi.implemented.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-white/[0.08] bg-[#222A34] p-4"
                  >
                    <p className="font-display text-sm font-bold text-[#F3F1E9]">{item.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A0A8AE]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </BentoCard>

            {/* Exploring / Evaluating */}
            <BentoCard className="border-dashed border-white/20 bg-[#171E26]/70 p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <FlaskConical className="h-5 w-5 text-[#A0A8AE]" />
                  <h4 className="font-display text-lg font-bold text-[#F3F1E9]">
                    Exploring / Evaluating
                  </h4>
                </div>
                <TechTag label="R&D / EVALUATION" tone="muted" />
              </div>

              <div className="mt-5 space-y-3">
                {AI_ENGINEERING.nextInAndroidAi.evaluating.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between gap-1.5 rounded-xl border border-dashed border-white/[0.12] bg-[#101419]/65 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[#F3F1E9]">{item.name}</p>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#A0A8AE]">
                        Evaluating
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#A0A8AE]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </BentoCard>
          </div>
        </div>
      </div>
    </section>
  );
}
