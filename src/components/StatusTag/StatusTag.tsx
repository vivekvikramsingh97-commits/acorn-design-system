import type { HTMLAttributes } from 'react';
import './StatusTag.css';

export type StatusTagTone = 'positive' | 'negative' | 'info' | 'reward' | 'selected';

export interface StatusTagProps extends HTMLAttributes<HTMLSpanElement> {
  /** What the tag means. Always back it up with a clear word. */
  tone?: StatusTagTone;
}

export function StatusTag({ tone = 'positive', className, ...rest }: StatusTagProps) {
  return <span {...rest} className={['acorn-tag', `acorn-tag--${tone}`, className].filter(Boolean).join(' ')} />;
}
