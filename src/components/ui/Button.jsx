import { cn } from '../../lib/cn';
import Icon from './Icon';

const VARIANTS = {
  primary:     'bg-vr-green-500 text-white border-transparent shadow-btn-green',
  primaryBlue: 'bg-vr-blue-700 text-white border-transparent shadow-btn-blue',
  secondary:   'bg-vr-sand text-vr-navy border-vr-border',
  outline:     'bg-transparent text-vr-navy border-vr-border-strong',
  ghost:       'bg-transparent text-vr-blue-700 border-transparent',
  dark:        'bg-vr-navy text-white border-transparent',
  danger:      'bg-vr-red-500 text-white border-transparent',
};

const SIZES = {
  lg: 'h-14 px-7 text-base rounded-[18px] gap-2.5',
  md: 'h-[52px] px-6 text-[15px] rounded-2xl gap-2.5',
  sm: 'h-11 px-[18px] text-[13.5px] rounded-xl gap-2',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  style = {},
}) {
  const iconSize = size === 'sm' ? 17 : 19;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={cn(
        'inline-flex items-center justify-center border font-sans font-semibold tracking-[0.01em] cursor-pointer',
        'transition-transform duration-150 active:scale-[0.97]',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        fullWidth && 'w-full',
        disabled && 'opacity-50 cursor-not-allowed',
        className,
      )}
    >
      {icon && <Icon name={icon} size={iconSize} stroke={2.2} />}
      {children && <span>{children}</span>}
      {iconRight && <Icon name={iconRight} size={iconSize} stroke={2.2} />}
    </button>
  );
}
