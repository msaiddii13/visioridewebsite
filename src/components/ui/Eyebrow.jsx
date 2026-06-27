import { cn } from '../../lib/cn';

export default function Eyebrow({ children, onDark = false, className = '' }) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 text-[11.5px] font-semibold tracking-[0.1em] uppercase mb-5',
        className,
      )}
      style={{ color: onDark ? '#3AB97D' : '#2E8B5C' }}
    >
      <span className="inline-block w-7 h-[1.5px] rounded-sm bg-current flex-shrink-0" />
      {children}
    </div>
  );
}
