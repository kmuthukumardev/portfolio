import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Radio, ShieldCheck, Smartphone, Sparkles, Terminal } from 'lucide-react';

const FLOATING_TAGS = [
  { label: 'Kotlin', pos: 'top-2 left-2 sm:left-6', delay: 0 },
  { label: 'Jetpack Compose', pos: 'top-14 right-0 sm:right-2', delay: 0.4 },
  { label: 'Claude Code', pos: 'top-[42%] -left-2 sm:-left-4', delay: 0.8 },
  { label: 'MCP', pos: 'top-[46%] right-2 sm:right-4', delay: 1.1 },
  { label: 'Qwen LLM', pos: 'bottom-28 left-4 sm:left-8', delay: 0.6 },
  { label: 'Clean Architecture', pos: 'bottom-6 right-4 sm:right-10', delay: 1.3 },
  { label: 'OWASP', pos: 'bottom-2 left-[42%]', delay: 0.9 },
];

export function HeroShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const layerSlowY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const layerFastY = useTransform(scrollYProgress, [0, 1], [0, -44]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[600px] py-4 lg:py-0"
      aria-label="Interactive Android and AI engineering interface showcase"
    >
      {/* Subtle architectural glow */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full bg-[#C7F36B]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      {/* SVG architectural connection lines */}
      <svg
        viewBox="0 0 560 520"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M190 140 C 260 140, 270 110, 325 110"
          stroke="rgba(199,243,107,0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M210 290 C 260 300, 275 340, 315 355"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="325" cy="110" r="4" fill="#C7F36B" />
        <circle cx="190" cy="140" r="3.5" fill="#F3F1E9" />
        <circle cx="315" cy="355" r="3.5" fill="#C7F36B" />
      </svg>

      {/* Main asymmetric composition grid */}
      <div className="relative grid grid-cols-12 gap-3.5 sm:gap-4">
        {/* 1. Android Mobile Application Mockup */}
        <motion.div
          style={{ y: layerSlowY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 sm:col-span-6"
        >
          <div className="rounded-[24px] border border-white/[0.12] bg-[#171E26] p-3.5 shadow-2xl">
            {/* Phone top bar */}
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
              <div className="flex items-center gap-2">
                <Smartphone className="h-3.5 w-3.5 text-[#C7F36B]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F3F1E9]">
                  Compose M3
                </span>
              </div>
              <span className="rounded-full bg-[#C7F36B]/15 px-2 py-0.5 font-mono text-[9px] text-[#C7F36B]">
                StateFlow
              </span>
            </div>

            {/* Streaming AI Chat Card inside Android App */}
            <div className="mt-3 space-y-2.5">
              <div className="rounded-2xl border border-white/[0.08] bg-[#222A34] p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#C7F36B]">QWEN LLM STREAM</span>
                  <Sparkles className="h-3 w-3 text-[#C7F36B]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F3F1E9]/90">
                  Analyzing VIN frame &amp; syncing offline Room ledger...
                </p>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="h-1.5 w-10 rounded-full bg-[#C7F36B]" />
                  <span className="h-1.5 w-6 rounded-full bg-[#C7F36B]/40" />
                  <span className="h-1.5 w-3 rounded-full bg-white/15" />
                </div>
              </div>

              {/* Clean Architecture Layer Strip */}
              <div className="grid grid-cols-3 gap-1.5 text-center">
                {['Compose', 'ViewModel', 'UseCase'].map((layer) => (
                  <div
                    key={layer}
                    className="rounded-xl border border-white/[0.07] bg-[#101419]/80 px-1.5 py-2 font-mono text-[9px] text-[#A0A8AE]"
                  >
                    {layer}
                  </div>
                ))}
              </div>

              {/* Security status pill */}
              <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#222A34]/70 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C7F36B]" />
                  <span className="font-mono text-[10px] text-[#F3F1E9]">Keystore + MobSF</span>
                </div>
                <span className="font-mono text-[9px] text-[#C7F36B]">VERIFIED</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column stacked interfaces */}
        <div className="col-span-12 flex flex-col gap-3.5 sm:col-span-6 sm:mt-8">
          {/* 2. AI Engineering / Code Assistant Interface */}
          <motion.div
            style={{ y: layerFastY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[22px] border border-white/[0.11] bg-[#222A34]/95 p-3.5 shadow-card backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-[#C7F36B]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F3F1E9]">
                  Agentic IDE · MCP
                </span>
              </div>
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-[#C7F36B]" />
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5 font-mono text-[10px] leading-relaxed">
              <div className="flex items-center gap-2 text-[#A0A8AE]">
                <span className="text-[#C7F36B]">&gt;</span>
                <span>mcp://repo/pos-sync-usecase</span>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[#101419]/90 p-2.5 text-[10px]">
                <p className="text-[#A0A8AE]">
                  <span className="text-[#C7F36B]">class</span> SyncOrderUseCase @Inject
                </p>
                <p className="pl-3 text-[#F3F1E9]/85">repo.enqueueOfflineWork()</p>
                <p className="mt-1 text-[#C7F36B]/85">+ JUnit + MockK tests generated</p>
              </div>
            </div>
          </motion.div>

          {/* 3. Enterprise POS / Automotive IVI Interface */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[22px] border border-white/[0.11] bg-[#171E26] p-3.5 shadow-card"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
              <div className="flex items-center gap-2">
                <Radio className="h-3.5 w-3.5 text-[#C7F36B]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F3F1E9]">
                  POS &amp; IVI Head-Unit
                </span>
              </div>
              <Cpu className="h-3.5 w-3.5 text-[#A0A8AE]" />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/[0.07] bg-[#222A34] p-2.5">
                <p className="font-mono text-[9px] text-[#A0A8AE]">KDS / ODS SYNC</p>
                <p className="mt-1 font-display text-sm font-bold text-[#F3F1E9]">WebSocket</p>
                <p className="mt-0.5 font-mono text-[9px] text-[#C7F36B]">Offline Queue Ready</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#222A34] p-2.5">
                <p className="font-mono text-[9px] text-[#A0A8AE]">IVI AUDIO</p>
                <p className="mt-1 font-display text-sm font-bold text-[#F3F1E9]">98.3 FM</p>
                <p className="mt-0.5 font-mono text-[9px] text-[#A0A8AE]">AudioFocus Active</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating technical badges */}
      <div className="mt-5 flex flex-wrap justify-center gap-2 lg:mt-0">
        {FLOATING_TAGS.map((tag, index) => (
          <motion.span
            key={tag.label}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
            transition={{
              opacity: { duration: 0.4, delay: 0.25 + index * 0.06 },
              scale: { duration: 0.4, delay: 0.25 + index * 0.06 },
              y: {
                duration: 4 + (index % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: tag.delay,
              },
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.11] bg-[#222A34]/90 px-3 py-1 font-mono text-[11px] text-[#F3F1E9] shadow-lg backdrop-blur-sm lg:my-1"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C7F36B]" aria-hidden="true" />
            {tag.label}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
