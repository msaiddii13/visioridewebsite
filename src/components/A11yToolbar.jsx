import { useEffect, useState } from 'react';
import { cn } from '../lib/cn';
import Icon from './ui/Icon';

const SIZES = ['default', 'larger', 'largest'];
const SIZE_LABEL = { default: 'A', larger: 'A+', largest: 'A++' };

function readPref(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try { return window.localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}

function writePref(key, value) {
  try { window.localStorage.setItem(key, value); } catch {}
}

export default function A11yToolbar() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(() => readPref('vr-a11y-size', 'default'));
  const [contrast, setContrast] = useState(() => readPref('vr-a11y-contrast', 'normal'));

  useEffect(() => {
    document.body.classList.remove('a11y-text-larger', 'a11y-text-largest');
    if (size === 'larger')  document.body.classList.add('a11y-text-larger');
    if (size === 'largest') document.body.classList.add('a11y-text-largest');
    writePref('vr-a11y-size', size);
  }, [size]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', contrast === 'high');
    writePref('vr-a11y-contrast', contrast);
  }, [contrast]);

  const cycleSize = () => {
    const next = SIZES[(SIZES.indexOf(size) + 1) % SIZES.length];
    setSize(next);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[110] flex flex-col items-end gap-3 max-sm:bottom-4 max-sm:right-4">
      {open && (
        <div
          role="region"
          aria-label="Accessibility options"
          className="bg-vr-paper border-2 border-vr-border-strong rounded-2xl shadow-card-hover p-4 w-[260px] flex flex-col gap-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-bold text-heading">Accessibility</h2>
            <button
              type="button"
              aria-label="Close accessibility menu"
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-vr-navy hover:bg-vr-sand"
            >
              <Icon name="close" size={16} />
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-muted">Text size</span>
            <button
              type="button"
              onClick={cycleSize}
              aria-label={`Text size: ${size}. Click to cycle.`}
              className="flex items-center justify-between h-11 px-3 rounded-xl border-2 border-vr-border-strong bg-vr-cream font-semibold text-vr-navy"
            >
              <span className="text-[15px]">{SIZE_LABEL[size]} — {size}</span>
              <Icon name="arrow" size={18} />
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-muted">Contrast</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'normal', label: 'Normal' },
                { value: 'high',   label: 'High'   },
              ].map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setContrast(opt.value)}
                  aria-pressed={contrast === opt.value}
                  className={cn(
                    'h-11 rounded-xl border-2 font-semibold text-[14px]',
                    contrast === opt.value
                      ? 'bg-vr-navy text-white border-vr-navy'
                      : 'bg-vr-cream text-vr-navy border-vr-border-strong',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? 'Close accessibility menu' : 'Open accessibility menu'}
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
        className="inline-flex items-center gap-2 h-12 px-4 max-sm:px-0 max-sm:w-12 max-sm:justify-center rounded-full bg-vr-navy text-white font-semibold text-[14px] shadow-card-hover border-2 border-vr-navy hover:bg-vr-blue-700 hover:border-vr-blue-700"
      >
        <Icon name="eye" size={18} color="#fff" />
        <span className="max-sm:sr-only">Accessibility</span>
      </button>
    </div>
  );
}
