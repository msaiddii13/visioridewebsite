import { useState, useEffect } from 'react';
import { cn } from '../lib/cn';
import Logo from './ui/Logo';
import Icon from './ui/Icon';

const LINKS = [
  { href: '#how',          label: 'How it works'     },
  { href: '#modes',        label: 'Accessibility'    },
  { href: '#safety',       label: 'Safety'           },
  { href: '#institutions', label: 'For institutions' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={cn(
      'sticky top-0 z-[100] border-b transition-all duration-300',
      scrolled || open
        ? 'bg-vr-cream/90 backdrop-blur-[18px] backdrop-saturate-[1.4] border-vr-border shadow-nav'
        : 'border-transparent',
    )}>
      <div className="max-w-site mx-auto px-8 max-sm:px-5 h-[76px] flex items-center justify-between gap-6">
        <a href="#top" className="inline-flex" onClick={() => setOpen(false)}>
          <Logo size={36} />
        </a>

        <nav className="flex gap-8 max-lg:hidden" aria-label="Primary">
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14.5px] font-medium text-vr-navy opacity-70 hover:opacity-100 transition-opacity duration-150 tracking-[0.01em]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#waitlist"
            className="text-[13.5px] font-semibold text-white bg-vr-navy px-[22px] py-2.5 rounded-full border-[1.5px] border-vr-navy tracking-[0.02em] transition-colors duration-150 hover:bg-vr-blue-700 hover:border-vr-blue-700 max-sm:hidden"
            onClick={() => setOpen(false)}
          >
            Join the waitlist
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(v => !v)}
            className="hidden max-lg:inline-flex items-center justify-center w-11 h-11 rounded-xl border border-vr-border-strong text-vr-navy transition-colors duration-150 hover:bg-vr-sand"
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'hidden max-lg:block overflow-hidden transition-[max-height,opacity] duration-300 ease-out border-t border-vr-border',
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-transparent',
        )}
      >
        <nav className="px-8 max-sm:px-5 py-5 flex flex-col gap-1" aria-label="Mobile">
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[16px] font-medium text-vr-navy py-3 border-b border-vr-border last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center h-12 px-5 rounded-2xl bg-vr-navy text-white font-semibold text-[15px]"
          >
            Join the waitlist
          </a>
        </nav>
      </div>
    </header>
  );
}
