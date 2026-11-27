import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Logo All Fill Dev. Atur tinggi lewat className (contoh: h-10). */
export function Logo({ priority, className, white }: { priority?: boolean; className?: string; white?: boolean }) {
  return (
    <Link href="/" aria-label="Gerak, ke beranda" className={cn('inline-flex shrink-0', className)}>
      <Image
        src={white ? '/brand/allfilldev-logo-white.png' : '/brand/allfilldev-logo.png'}
        alt="All Fill Dev"
        width={480}
        height={335}
        priority={priority}
        className="h-full w-auto"
      />
    </Link>
  );
}
