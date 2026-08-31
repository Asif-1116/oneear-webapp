import { type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  hover?: boolean;
  dark?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  sm: 'p-5',
  md: 'p-7',
  lg: 'p-9',
};

export function GlassCard({
  children,
  hover = false,
  dark = false,
  padding = 'md',
  className = '',
  ...rest
}: GlassCardProps) {
  return (
    <motion.div
      className={`${dark ? 'glass-dark' : 'glass'} rounded-3xl ${paddingClasses[padding]} ${
        hover ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-lg' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
