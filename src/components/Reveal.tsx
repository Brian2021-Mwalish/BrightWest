import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

interface RevealProps {
  as?: 'div' | 'section' | 'article' | 'li' | 'h3';
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  className?: string;
  children: ReactNode;
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function Reveal({ as, delay = 0, direction = 'up', className = '', children }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const Tag: ElementType = as ?? 'div';

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hidden =
    direction === 'left' ? '-translate-x-6' : direction === 'right' ? 'translate-x-6' : direction === 'none' ? '' : 'translate-y-6';

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView ? 'translate-x-0 translate-y-0 opacity-100' : `opacity-0 ${hidden}`
      } ${className}`}
    >
      {children}
    </Tag>
  );
}