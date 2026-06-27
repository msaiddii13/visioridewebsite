import { useRef, useState, useEffect } from 'react';
import { cn } from '../../lib/cn';

export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const reveal = () => { if (!done) { done = true; setShown(true); } };
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { reveal(); io.disconnect(); } }),
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    const t = setTimeout(reveal, 600);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-[opacity,transform] duration-700',
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7',
        className,
      )}
      style={{
        transitionDelay: delay ? `${delay}s` : undefined,
        transitionTimingFunction: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      }}
    >
      {children}
    </Tag>
  );
}
