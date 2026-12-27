import {
  Cable,
  Cpu,
  HardDrive,
  Keyboard,
  Laptop,
  MemoryStick,
  Microchip,
  Monitor,
  Mouse,
  PcCase,
  Router,
} from 'lucide-react';
import { cn } from '@/utils/cn';

const ICON_MAP = {
  laptop: Laptop,
  desktop: PcCase,
  monitor: Monitor,
  keyboard: Keyboard,
  mouse: Mouse,
  ram: MemoryStick,
  storage: HardDrive,
  gpu: Cpu,
  processor: Microchip,
  accessories: Cable,
  networking: Router,
};

const SIZE_CLASSES = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-13 w-13',
};

const ICON_SIZES = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export function CategoryIcon({
  iconKey = 'laptop',
  size = 'md',
  variant = 'subtle',
  className = '',
}) {
  const Icon = ICON_MAP[iconKey] || Cpu;

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[var(--radius-control)] transition-all duration-150',
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        variant === 'navy'
          ? 'bg-gradient-to-br from-[#3478ff] to-[#6842e8] text-white shadow-[0_0_18px_-4px_rgba(52,120,255,0.6)]'
          : 'border border-brand-cobalt-border/50 bg-brand-cobalt-soft text-brand-cyan group-hover:border-brand-cobalt group-hover:bg-brand-cobalt group-hover:text-white',
        className
      )}
    >
      <Icon className={ICON_SIZES[size] || ICON_SIZES.md} aria-hidden="true" />
    </span>
  );
}
