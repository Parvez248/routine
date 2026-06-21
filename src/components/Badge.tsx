import type { ClassType } from '@/lib/types';

interface BadgeProps {
  type: ClassType;
  size?: 'sm' | 'md';
}

export function Badge({ type, size = 'md' }: BadgeProps) {
  const isTheory = type === 'Theory';
  const px = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs';
  return (
    <span
      className={`inline-flex items-center font-bold tracking-widest uppercase rounded-full text-white ${px}`}
      style={{
        background: isTheory
          ? 'linear-gradient(135deg, #10B981, #14B8A6)'
          : 'linear-gradient(135deg, #F59E0B, #F97316)',
      }}
    >
      {type}
    </span>
  );
}
