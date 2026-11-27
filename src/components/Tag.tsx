import { cn } from '@/lib/utils';

/** Label kotak kecil di foto produk: diskon (oranye) atau "Baru" (putih). */
export function Tag({ children, sale, className }: { children: React.ReactNode; sale?: boolean; className?: string }) {
  return <span className={cn('cond border border-ink px-2 py-0.5 text-sm', sale ? 'bg-accent' : 'bg-white', className)}>{children}</span>;
}
