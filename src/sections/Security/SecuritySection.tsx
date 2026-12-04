import { useState } from 'react';
import { motion } from 'framer-motion';
import { KeyRound, Lock, Network, ShieldCheck, ShieldAlert } from 'lucide-react';
import { SECURITY_DATA, SecurityControl } from '../../data/security';
import { BentoCard } from '../../components/ui/BentoCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { TechTag } from '../../components/ui/TechTag';

const DOMAINS: Array<'All' | SecurityControl['domain']> = [
  'All',
  'Verification',
  'Data Protection',
  'Network & Build',
  'Runtime & Supply Chain',
];

const DOMAIN_ICONS: Record<SecurityControl['domain'], typeof ShieldCheck> = {
  Verification: ShieldAlert,
  'Data Protection': KeyRound,
  'Network & Build': Network,
  'Runtime & Supply Chain': Lock,
};

export function SecuritySection() {
  const [activeDomain, setActiveDomain] = useState<'All' | SecurityControl['domain']>('All');

  const controls =
    activeDomain === 'All'
      ? SECURITY_DATA.controls
      : SECURITY_DATA.controls.filter((c) => c.domain === activeDomain);

  return (
    <section id="security" className="border-b border-white/[0.08] bg-[#101419] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Mobile Application Security"
          title={SECURITY_DATA.heading}
          accentWord="Architecture."
          description={SECURITY_DATA.subheading}
        />

        {/* Security Dashboard Shell */}
        <BentoCard className="mt-12 overflow-hidden p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C7F36B]/30 bg-[#C7F36B]/10 text-[#C7F36B]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C7F36B]">
                  Security Posture Matrix
                </p>
                <p className="text-sm text-[#A0A8AE]">
                  Applied across human-written and AI-generated Android features
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {DOMAINS.map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setActiveDomain(domain)}
                  className={`rounded-xl px-3 py-1.5 font-mono text-xs transition ${
                    activeDomain === domain
                      ? 'bg-[#C7F36B] font-semibold text-[#101419]'
                      : 'border border-white/[0.09] bg-[#171E26] text-[#A0A8AE] hover:text-[#F3F1E9]'
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {controls.map((control, index) => {
              const Icon = DOMAIN_ICONS[control.domain];
              return (
                <motion.div
                  key={control.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#171E26] p-5 transition hover:border-[#C7F36B]/30"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Icon className="h-4 w-4 text-[#C7F36B]" />
                      <TechTag label={control.domain} tone="muted" />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#F3F1E9]">
                      {control.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A0A8AE]">
                      {control.summary}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-white/[0.07] pt-3 font-mono text-[11px] text-[#F3F1E9]/80">
                    {control.practice}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
