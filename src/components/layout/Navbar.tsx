import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { getResumeUrl, handleResumeDownload } from '../../utils/resume';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'ai-engineering', label: 'AI Workflow' },
  { id: 'expertise', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'security', label: 'Security' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const resumeHref = getResumeUrl();

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#101419]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-3 rounded-xl py-1 pr-2 transition"
          aria-label="Muthukumar K — Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-[#222A34] font-display text-sm font-bold text-[#F3F1E9] transition group-hover:border-[#C7F36B]/50">
            M<span className="text-[#C7F36B]">K</span>
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold text-[#F3F1E9]">Muthukumar K</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A8AE]">
              Android + AI Engineer
            </p>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#101419]' : 'text-[#A0A8AE] hover:text-[#F3F1E9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#C7F36B]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={resumeHref}
            download={PROFILE.resumeFilename}
            onClick={handleResumeDownload}
            className="inline-flex items-center gap-2 rounded-xl border border-[#C7F36B]/35 bg-[#C7F36B]/10 px-3.5 py-2 font-mono text-xs font-medium text-[#C7F36B] transition hover:bg-[#C7F36B] hover:text-[#101419]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-[#222A34] text-[#F3F1E9] transition hover:border-[#C7F36B]/40 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-white/[0.08] bg-[#171E26] lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border-[#C7F36B]/40 bg-[#C7F36B]/15 text-[#C7F36B]'
                        : 'border-white/[0.07] bg-[#222A34] text-[#F3F1E9]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
