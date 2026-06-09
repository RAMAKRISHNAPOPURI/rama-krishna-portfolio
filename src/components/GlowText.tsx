import type { ReactNode } from 'react';

interface GlowTextProps {
  children: ReactNode;
  as?: 'span' | 'strong' | 'em';
  className?: string;
}

export function GlowText({ children, as: Tag = 'span', className = '' }: GlowTextProps) {
  return <Tag className={`glow-text ${className}`.trim()}>{children}</Tag>;
}
