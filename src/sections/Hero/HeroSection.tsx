import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Download, Eye, Shield, Smartphone, Sparkles, Clock } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PortraitAvatar } from '../../components/ui/PortraitAvatar';
import { ResumePreviewModal } from '../../components/ui/ResumePreviewModal';
import { getResumeUrl, handleResumeDownload } from '../../utils/resume';
import { HeroShowcase } from './HeroShowcase';

const HIGHLIGHT_ICONS = [Clock, Smartphone, Sparkles, Shield];

export function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const resumeHref = getResumeUrl();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PROFILE.animatedTitles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/[0.08] bg-ambient-radial py-14 sm:py-20 lg:min-h-[calc(100vh-4.5rem)] lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column — Editorial Focus */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-3.5"
          >
            <PortraitAvatar variant="badge" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C7F36B]">
              {PROFILE.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.06] text-[#F3F1E9] sm:text-5xl xl:text-[3.5rem]"
          >
            {PROFILE.headline.prefix}
            <span className="text-[#C7F36B]">{PROFILE.headline.highlightOne}</span>
            {PROFILE.headline.middle}
            <span className="text-[#C7F36B]">{PROFILE.headline.highlightTwo}</span>
            {PROFILE.headline.suffix}
          </motion.h1>

          {/* Animated Role Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-xs uppercase tracking-wider text-[#A0A8AE]">
              Role Focus:
            </span>
            <div className="relative inline-flex h-8 min-w-[245px] items-center overflow-hidden rounded-full border border-[#C7F36B]/30 bg-[#171E26] px-3.5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.animatedTitles[titleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="font-mono text-xs font-medium text-[#C7F36B]"
                >
                  {PROFILE.animatedTitles[titleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A0A8AE] sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-6 py-3.5 font-display text-sm font-bold text-[#101419] transition hover:brightness-105"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={resumeHref}
              download={PROFILE.resumeFilename}
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.14] bg-[#222A34] px-6 py-3.5 font-display text-sm font-semibold text-[#F3F1E9] transition hover:border-[#C7F36B]/50 hover:text-[#C7F36B]"
            >
              <Download className="h-4 w-4 text-[#C7F36B]" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              aria-label="Preview Resume PDF"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#171E26] px-4 py-3.5 font-mono text-xs font-medium text-[#A0A8AE] transition hover:border-[#C7F36B]/45 hover:text-[#F3F1E9]"
            >
              <Eye className="h-4 w-4 text-[#C7F36B]" />
              <span>Preview</span>
            </button>
          </motion.div>

          {/* Compact Professional Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            {PROFILE.heroHighlights.map((highlight, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div
                  key={highlight}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#171E26]/85 px-3.5 py-2.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#C7F36B]" />
                  <span className="font-mono text-xs text-[#F3F1E9]">{highlight}</span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Right Column — Signature Visual */}
        <div className="lg:col-span-6">
          <HeroShowcase />
        </div>
      </div>

      <ResumePreviewModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
