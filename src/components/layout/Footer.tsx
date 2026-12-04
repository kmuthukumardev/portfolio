import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#101419] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#F3F1E9]">
            {PROFILE.name}{' '}
            <span className="font-mono text-xs font-normal text-[#A0A8AE]">
              · {PROFILE.location}
            </span>
          </p>
          <p className="mt-1 font-mono text-xs text-[#A0A8AE]">
            Engineering Beyond the Screen · Built with React, TypeScript &amp; Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#A0A8AE] transition hover:text-[#C7F36B]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-xs text-[#A0A8AE] transition hover:text-[#C7F36B]"
          >
            Email
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-[#222A34] px-3.5 py-2 font-mono text-xs text-[#F3F1E9] transition hover:border-[#C7F36B]/50 hover:text-[#C7F36B]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#C7F36B]" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
