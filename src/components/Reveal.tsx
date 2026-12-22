import type { ReactNode } from 'react';
import { useReveal } from '../hooks';

type Props = {
  children: ReactNode;
  className?: string;
  /** Milliseconds to wait before animating in. */
  delay?: number;
  from?: 'up' | 'left' | 'right';
};

/** Fades and slides its content in the first time it scrolls into view. Styles live in index.css (.reveal). */
export function Reveal({ children, className = '', delay = 0, from = 'up' }: Props) {
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal={from}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
