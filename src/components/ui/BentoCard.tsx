import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface BentoCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  glass?: boolean;
}

export function BentoCard({
  children,
  className = '',
  interactive = false,
  glass = false,
  ...motionProps
}: BentoCardProps) {
  const baseSurface = glass
    ? 'bg-[#222A34]/75 backdrop-blur-md'
    : 'bg-[#222A34]';

  const interactiveClasses = interactive
    ? 'transition-colors duration-300 hover:border-[#C7F36B]/35 hover:bg-[#293440]/90'
    : '';

  return (
    <motion.div
      className={`relative rounded-[20px] border border-white/[0.09] ${baseSurface} shadow-card ${interactiveClasses} ${className}`}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
