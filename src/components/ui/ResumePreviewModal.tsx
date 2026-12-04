import { Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { getResumeUrl, handleResumeDownload } from '../../utils/resume';
import { Modal } from './Modal';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumePreviewModal({ isOpen, onClose }: ResumePreviewModalProps) {
  const resumeUrl = getResumeUrl();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Resume — Muthukumar K"
      subtitle="Senior Android Developer · AI-Powered Development"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-[#A0A8AE]">{PROFILE.resumeFilename}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#222A34] px-3.5 py-2 font-mono text-xs text-[#F3F1E9] transition hover:border-[#C7F36B]/50 hover:text-[#C7F36B]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open in New Tab</span>
            </a>
            <button
              type="button"
              onClick={() => handleResumeDownload()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C7F36B] px-4 py-2 font-display text-xs font-bold text-[#101419] transition hover:brightness-105"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101419]">
          <iframe
            src={resumeUrl}
            title="Muthukumar K Resume PDF Preview"
            className="h-[65vh] w-full"
          />
        </div>
      </div>
    </Modal>
  );
}
