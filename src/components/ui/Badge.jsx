import { cn } from '../../lib/cn';

const STATUS = {
  idle:      'bg-vr-green-050 text-vr-green-700',
  completed: 'bg-vr-green-050 text-vr-green-700',
  inride:    'bg-vr-blue-050 text-vr-blue-700',
  info:      'bg-vr-blue-050 text-vr-blue-700',
  waiting:   'bg-vr-amber-050 text-vr-amber-700',
  pending:   'bg-vr-amber-050 text-vr-amber-700',
  sos:       'bg-vr-red-050 text-vr-red-500',
  neutral:   'bg-vr-sand text-muted',
};

const DOT_COLORS = {
  idle:      'bg-vr-green-500',
  completed: 'bg-vr-green-500',
  inride:    'bg-vr-blue-700',
  info:      'bg-vr-blue-700',
  waiting:   'bg-vr-amber-500',
  pending:   'bg-vr-amber-500',
  sos:       'bg-vr-red-500',
  neutral:   'bg-muted',
};

export default function Badge({ status = 'idle', children, dot = true, size = 'md', className = '' }) {
  const isSmall = size === 'sm';
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full font-sans font-semibold whitespace-nowrap',
      isSmall ? 'text-[11px] px-[9px] py-1' : 'text-[12px] px-3 py-1.5',
      STATUS[status] || STATUS.idle,
      className,
    )}>
      {dot && (
        <span className={cn(
          'rounded-full flex-shrink-0',
          isSmall ? 'w-[5px] h-[5px]' : 'w-[6px] h-[6px]',
          DOT_COLORS[status] || DOT_COLORS.idle,
        )} />
      )}
      {children}
    </span>
  );
}
