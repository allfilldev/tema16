'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Review } from '@/content/catalog';
import { cn, stars } from '@/lib/utils';

const BARS = [
  { star: 5, pct: 86 },
  { star: 4, pct: 10 },
  { star: 3, pct: 3 },
  { star: 2, pct: 1 },
  { star: 1, pct: 0 },
];

export function Reviews({ rating, count, reviews, apparel, waHref }: { rating: number; count: number; reviews: Review[]; apparel: boolean; waHref: string }) {
  const [f, setF] = useState('semua');
  const filters = [
    { id: 'semua', label: 'Semua' },
    { id: 'foto', label: 'Dengan foto' },
    ...(apparel ? [...new Set(reviews.map((r) => r.size).filter(Boolean))].map((s) => ({ id: s as string, label: `Ukuran ${s}` })) : []),
  ];
  const list = reviews.filter((r) => f === 'semua' || (f === 'foto' ? r.photos.length > 0 : r.size === f));

  return (
    <section id="ulasan" className="container-page grid items-start gap-10 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
      <div>
        <h2 data-reveal="" className="cond mb-4 text-5xl leading-none">Ulasan</h2>
        <div className="flex items-baseline gap-3">
          <span className="cond text-8xl leading-[0.9]">{rating.toFixed(1)}</span>
          <span>
            <span className="block text-accent-ink">{stars(rating)}</span>
            <span className="text-sm text-subtle">dari {count} ulasan</span>
          </span>
        </div>
        <div data-reveal-stagger="" className="mt-5 mb-6 grid gap-1.5 text-[13px]">
          {BARS.map((b) => (
            <div key={b.star} className="grid grid-cols-[24px_1fr_36px] items-center gap-2.5">
              <span>{b.star}★</span>
              <span className="h-1.5 bg-line"><span className="block h-1.5 bg-ink" style={{ width: `${b.pct}%` }} /></span>
              <span className="text-subtle">{b.pct}%</span>
            </div>
          ))}
        </div>
        {apparel && (
          <>
            <p className="mb-2 font-semibold">Ukuran terasa</p>
            <div className="relative h-1.5 bg-line" aria-label="Rata-rata ukuran terasa pas">
              <span className="absolute -top-[5px] left-[52%] size-4 rounded-full border-2 border-ink bg-accent" />
            </div>
            <div className="mt-2.5 mb-6 flex justify-between text-[13px] text-subtle">
              <span>Kekecilan</span>
              <span className="font-bold text-ink">Pas</span>
              <span>Kebesaran</span>
            </div>
          </>
        )}
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn border border-ink hover:bg-ink hover:text-white">Kirim ulasan via WhatsApp</a>
      </div>
      <div>
        <div data-reveal-stagger="" role="group" aria-label="Filter ulasan" className="mb-2 flex flex-wrap gap-1.5">
          {filters.map((x) => (
            <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)} className={cn('pill', f === x.id && 'border-ink bg-ink text-white')}>
              {x.label}
            </button>
          ))}
        </div>
        {list.length ? (
          list.map((r) => (
            <article key={r.title} className="border-b border-line py-5">
              <div className="flex justify-between gap-3">
                <span className="text-accent-ink" aria-label={`${r.stars} dari 5 bintang`}>{stars(r.stars)}</span>
                <span className="text-[13px] text-subtle">{r.date}</span>
              </div>
              <p className="mt-1.5 mb-1 font-bold">{r.title}</p>
              <p className="mb-2.5 text-body">{r.text}</p>
              {r.photos.length > 0 && (
                <div data-reveal-stagger="" className="mb-2.5 flex gap-1.5">
                  {r.photos.map((src, i) => (
                    <span key={src} className="relative size-[72px] bg-photo">
                      <Image src={src} alt={`Foto ulasan ${r.who.split(',')[0]} ${i + 1}`} fill sizes="72px" className="object-cover" />
                    </span>
                  ))}
                </div>
              )}
              <p className="text-[13px] text-subtle">
                {r.who}
                {r.size && ` · Beli ${r.size}`}{r.height && `, tinggi ${r.height} cm`} · <span className="font-semibold text-ink">Pembeli terverifikasi</span>
              </p>
            </article>
          ))
        ) : (
          <p className="py-8 text-muted">Belum ada ulasan untuk filter ini.</p>
        )}
      </div>
    </section>
  );
}
