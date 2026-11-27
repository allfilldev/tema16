import { site } from '@/content/site';
import { rupiah } from '@/lib/utils';

export function shipText(subtotal: number) {
  const rem = Math.max(0, site.freeShipping - subtotal);
  return rem > 0 ? `Tambah ${rupiah(rem)} lagi untuk gratis ongkir` : 'Belanjaanmu dapat gratis ongkir reguler';
}

export function ShipProgress({ subtotal, className }: { subtotal: number; className?: string }) {
  const pct = Math.min(100, Math.round((subtotal / site.freeShipping) * 100));
  return (
    <div className={className}>
      <p className="mb-2 text-sm font-semibold">{shipText(subtotal)}</p>
      <div className="h-1.5 bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Menuju gratis ongkir">
        <div className="h-1.5 bg-accent transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
