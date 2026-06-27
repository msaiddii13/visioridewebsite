import { cn } from '../../lib/cn';

const TONES = {
  default: 'bg-vr-paper border-vr-border text-copy',
  calm:    'bg-vr-sand border-vr-border text-copy',
  success: 'bg-vr-green-050 border-vr-green-100 text-copy',
  dark:    'bg-vr-navy border-white/[0.08] text-white',
};

export default function Card({
  children,
  tone = 'default',
  accent,
  padding = 20,
  radius = 20,
  elevated = true,
  interactive = false,
  className = '',
  style = {},
  ...rest
}) {
  return (
    <div
      className={cn(
        'border relative overflow-hidden',
        elevated ? 'shadow-card' : '',
        interactive ? 'transition-[transform,box-shadow] duration-300 ease-out cursor-pointer hover:-translate-y-[3px] hover:shadow-card-hover' : '',
        TONES[tone] || TONES.default,
        className,
      )}
      style={{
        padding,
        borderRadius: radius,
        ...(accent ? { borderLeft: `4px solid ${accent}` } : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
