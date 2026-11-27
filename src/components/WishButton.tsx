'use client';

import { cn } from '@/lib/utils';
import { useCart } from './CartProvider';
import { Icon } from './Icon';

export function WishButton({ slug, name, className, boxed }: { slug: string; name: string; className?: string; boxed?: boolean }) {
  const { wishlist, toggleWish, ready } = useCart();
  const on = ready && wishlist.includes(slug);
  return (
    <button
      type="button"
      aria-label={on ? `Hapus ${name} dari wishlist` : `Simpan ${name} ke wishlist`}
      aria-pressed={on}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWish(slug);
      }}
      className={cn(
        'inline-flex items-center justify-center',
        boxed ? 'size-[54px] border border-line-2 bg-white' : 'size-9 rounded-full bg-white',
        on && 'text-accent-ink',
        className,
      )}
    >
      <svg width={boxed ? 20 : 16} height={boxed ? 20 : 16} viewBox="0 0 24 24" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
      </svg>
    </button>
  );
}

