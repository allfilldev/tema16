'use client';

import { cn } from '@/lib/utils';

export function QtyInput({ value, onChange, label, size = 'md' }: { value: number; onChange: (v: number) => void; label: string; size?: 'md' | 'lg' }) {
  const h = size === 'lg' ? 'h-[54px]' : 'h-11';
  return (
    <div className={cn('inline-flex items-center border border-line-2', h)}>
      <button type="button" aria-label={`Kurangi jumlah ${label}`} disabled={value <= 1} onClick={() => onChange(value - 1)} className="h-full w-11 text-xl disabled:text-line-2">
        −
      </button>
      <span aria-live="polite" className="min-w-7 text-center font-bold">{value}</span>
      <button type="button" aria-label={`Tambah jumlah ${label}`} disabled={value >= 10} onClick={() => onChange(value + 1)} className="h-full w-11 text-xl disabled:text-line-2">
        +
      </button>
    </div>
  );
}
