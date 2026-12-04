import { useState } from 'react';
import { Check, Copy, Download, Eye, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { BentoCard } from '../../components/ui/BentoCard';
import { PortraitAvatar } from '../../components/ui/PortraitAvatar';
import { ResumePreviewModal } from '../../components/ui/ResumePreviewModal';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { getResumeUrl, handleResumeDownload } from '../../utils/resume';

export function ContactSection() {
  const { copied, copy } = useCopyToClipboard();
  const [resumeOpen, setResumeOpen] = useState(false);
  const resumeHref = getResumeUrl();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#171E26]/55 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Get In Touch"
              title={PROFILE.contact.heading}
              accentWord="Meaningful."
              description={PROFILE.contact.description}
            />

            <BentoCard className="mt-8 p-6">
              <div className="flex items-center gap-4">
                <PortraitAvatar variant="badge" />
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F3F1E9]">
                    {PROFILE.name}
                  </h3>
                  <p className="font-mono text-xs text-[#C7F36B]">
                    Senior Android Developer · AI-First Engineering
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 border-t border-white/[0.08] pt-5 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-[#A0A8AE]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C7F36B]" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#A0A8AE]">
                  <Phone className="h-4 w-4 shrink-0 text-[#C7F36B]" />
                  <span>{PROFILE.phone}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#A0A8AE] sm:col-span-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#C7F36B]" />
                  <span>{PROFILE.email}</span>
                </div>
              </div>
            </BentoCard>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
            {/* Email Me */}
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex flex-col justify-between rounded-[20px] border border-[#C7F36B]/35 bg-[#C7F36B] p-6 text-[#101419] transition hover:brightness-105"
            >
              <Mail className="h-6 w-6" />
              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider opacity-75">
                  Direct Mail
                </p>
                <p className="mt-1 font-display text-xl font-bold">Email Me</p>
              </div>
            </a>

            {/* Call Me */}
            <a
              href={PROFILE.phoneHref}
              className="group flex flex-col justify-between rounded-[20px] border border-white/[0.09] bg-[#222A34] p-6 text-[#F3F1E9] transition hover:border-[#C7F36B]/45 hover:bg-[#293440]"
            >
              <Phone className="h-6 w-6 text-[#C7F36B]" />
              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A8AE]">
                  {PROFILE.phone}
                </p>
                <p className="mt-1 font-display text-xl font-bold">Call Me</p>
              </div>
            </a>

            {/* Connect on LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[20px] border border-white/[0.09] bg-[#222A34] p-6 text-[#F3F1E9] transition hover:border-[#C7F36B]/45 hover:bg-[#293440]"
            >
              <Linkedin className="h-6 w-6 text-[#C7F36B]" />
              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A8AE]">
                  Professional Profile
                </p>
                <p className="mt-1 font-display text-xl font-bold">Connect on LinkedIn</p>
              </div>
            </a>

            {/* Copy Email */}
            <button
              type="button"
              onClick={() => copy(PROFILE.email)}
              className="group flex flex-col justify-between rounded-[20px] border border-white/[0.09] bg-[#222A34] p-6 text-left text-[#F3F1E9] transition hover:border-[#C7F36B]/45 hover:bg-[#293440]"
            >
              {copied ? (
                <Check className="h-6 w-6 text-[#C7F36B]" />
              ) : (
                <Copy className="h-6 w-6 text-[#C7F36B]" />
              )}
              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A8AE]">
                  {copied ? 'Copied to Clipboard' : PROFILE.email}
                </p>
                <p className="mt-1 font-display text-xl font-bold">
                  {copied ? 'Email Copied' : 'Copy Email'}
                </p>
              </div>
            </button>

            {/* Download & Preview Resume (Full width bottom tile) */}
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-white/[0.11] bg-[#101419] px-6 py-5 text-[#F3F1E9]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7F36B]">
                  PDF Document
                </p>
                <p className="mt-1 font-display text-lg font-bold">Resume &amp; Credentials</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#222A34] px-4 py-2.5 font-mono text-xs font-medium text-[#F3F1E9] transition hover:border-[#C7F36B]/50 hover:text-[#C7F36B]"
                >
                  <Eye className="h-4 w-4 text-[#C7F36B]" />
                  <span>Preview PDF</span>
                </button>
                <a
                  href={resumeHref}
                  download={PROFILE.resumeFilename}
                  onClick={handleResumeDownload}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-4 py-2.5 font-display text-xs font-bold text-[#101419] transition hover:brightness-105"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ResumePreviewModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
