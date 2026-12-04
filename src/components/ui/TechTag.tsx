interface TechTagProps {
  label: string;
  tone?: 'default' | 'lime' | 'muted';
  className?: string;
}

export function TechTag({ label, tone = 'default', className = '' }: TechTagProps) {
  const toneClasses = {
    default: 'border-white/[0.09] bg-[#171E26]/90 text-[#F3F1E9]/90',
    lime: 'border-[#C7F36B]/30 bg-[#C7F36B]/10 text-[#C7F36B]',
    muted: 'border-white/[0.07] bg-[#101419]/70 text-[#A0A8AE]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium tracking-tight ${toneClasses} ${className}`}
    >
      {label}
    </span>
  );
}
