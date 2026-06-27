import { cn } from '../../lib/cn';

function Wordmark({ size = 28, onDark = false, className = '' }) {
  return (
    <span
      className={cn('font-sans font-bold whitespace-nowrap leading-none', className)}
      style={{
        fontSize: size,
        letterSpacing: '-0.02em',
        color: onDark ? '#fff' : '#08162A',
      }}
    >
      Visio<span style={{ color: '#3AB97D' }}>Ride</span>
    </span>
  );
}

export default function Logo({ size = 36, showWordmark = true, onDark = false, className = '' }) {
  const blue = '#1A4A8C';
  const green = '#3AB97D';
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="21" stroke={blue} strokeWidth="3" fill={onDark ? 'transparent' : 'rgba(255,255,255,0.08)'} />
        <path d="M24 3 a21 21 0 0 1 18.2 31.5" stroke={green} strokeWidth="3" strokeLinecap="round" fill="none" strokeDasharray="3.5 5.5" />
        <circle cx="20" cy="14.5" r="2.6" fill={blue} />
        <path d="M20 18 v9 M20 22 l5 4 M20 22 l-4 4" stroke={blue} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M25 26 l5 7" stroke={green} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="30.5" cy="33.5" r="1.5" fill={green} />
      </svg>
      {showWordmark && <Wordmark size={size * 0.62} onDark={onDark} />}
    </span>
  );
}
