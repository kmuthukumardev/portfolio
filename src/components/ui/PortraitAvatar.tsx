import { useState } from 'react';
import profilePhoto from '../../assets/profile-photo.jpg';

interface PortraitAvatarProps {
  variant?: 'card' | 'badge';
  className?: string;
}

export function PortraitAvatar({ variant = 'card', className = '' }: PortraitAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant === 'badge') {
    return (
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#C7F36B]/40 bg-[#222A34] shadow-glow ${className}`}
      >
        {!imgFailed ? (
          <img
            src={profilePhoto}
            alt="Muthukumar K"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <span className="font-display text-sm font-bold tracking-tight text-[#C7F36B]">
            MK
          </span>
        )}
        <span
          className="absolute bottom-0.5 right-0.5 h-2 w-2 rounded-full border border-[#101419] bg-[#C7F36B]"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#171E26] ${className}`}
    >
      {/* Corner registration ticks */}
      <span className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l-2 border-t-2 border-[#C7F36B]/70" />
      <span className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r-2 border-t-2 border-[#C7F36B]/70" />
      <span className="pointer-events-none absolute bottom-14 left-3 z-20 h-3 w-3 border-b-2 border-l-2 border-white/20" />
      <span className="pointer-events-none absolute bottom-14 right-3 z-20 h-3 w-3 border-b-2 border-r-2 border-white/20" />

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#101419]">
        {!imgFailed ? (
          <>
            <img
              src={profilePhoto}
              alt="Muthukumar K — Senior Android Developer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-top saturate-[0.92] contrast-[1.03] transition duration-500 group-hover:scale-[1.02] group-hover:saturate-100"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101419] via-[#101419]/15 to-transparent"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-tech-grid p-6 text-center">
            <svg
              viewBox="0 0 120 120"
              className="h-28 w-28 text-[#C7F36B]"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="6"
                y="6"
                width="108"
                height="108"
                rx="24"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
              />
              <circle cx="60" cy="46" r="18" stroke="#C7F36B" strokeWidth="2.5" />
              <path
                d="M28 96C32.5 78.5 45 70 60 70C75 70 87.5 78.5 92 96"
                stroke="#F3F1E9"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F1E9]">
              MUTHUKUMAR K
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#222A34]/90 px-4 py-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3F1E9]">
            Muthukumar K
          </p>
          <p className="font-mono text-[10px] text-[#A0A8AE]">Madurai, India · 4.8 Yrs</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C7F36B]/30 bg-[#C7F36B]/10 px-2.5 py-1 font-mono text-[10px] text-[#C7F36B]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C7F36B]" />
          ANDROID + AI
        </span>
      </div>
    </div>
  );
}
