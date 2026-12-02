'use client';

import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from './Icon';

/** Baris geser horizontal dengan tombol kiri kanan di kepala section. */
export function Rail({ title, label, extra, children, className }: { title: React.ReactNode; label: string; extra?: React.ReactNode; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.8), behavior: 'smooth' });
  };
  return (
    <section className={className}>
      <div className="container-page mb-6 flex flex-wrap items-end justify-between gap-4">
        {title}
        <div className="flex items-center gap-2">
          {extra}
          <button type="button" aria-label={`${label} sebelumnya`} onClick={() => go(-1)} className="hidden size-11 items-center justify-center border border-line-2 bg-white sm:inline-flex">
            <Icon name="left" size={18} stroke={2} />
          </button>
          <button type="button" aria-label={`${label} berikutnya`} onClick={() => go(1)} className="hidden size-11 items-center justify-center bg-ink text-white sm:inline-flex">
            <Icon name="right" size={18} stroke={2} />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        data-reveal-stagger=""
        className={cn('no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-[var(--gutter)] pr-[var(--gutter)] pl-[var(--gutter)] lg:pl-[max(var(--gutter),calc((100%-80rem)/2))]')}
      >
        {children}
      </div>
    </section>
  );
}
