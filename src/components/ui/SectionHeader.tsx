import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="text-[#C7F36B]">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#C7F36B] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#C7F36B]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold leading-[1.12] text-[#F3F1E9] sm:text-4xl lg:text-[2.75rem]">
        {renderTitle()}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A0A8AE] sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
