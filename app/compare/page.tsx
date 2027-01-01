'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useApp } from '@/app/providers';
import { posterUrl, getMediaTitle, formatYear, getMediaDate } from '@/lib/utils';

type CompareItem = {
  id: number;
  title?: string;
  name?: string;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
  popularity?: number;
  poster_path?: string | null;
};

export default function ComparePage() {
  const { t } = useApp();
  const [a, setA] = useState<CompareItem | null>(null);
  const [b, setB] = useState<CompareItem | null>(null);
  const [pool, setPool] = useState<CompareItem[]>([]);

  useEffect(() => {
    fetch('/api/discover?type=movie&sort=popularity.desc')
      .then(r => r.json())
      .then(d => setPool(d.results || []));
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold mb-6 text-center">{t('compareTitle')}</h1>
          <div className="grid grid-cols-2 gap-4 md:gap-8">
            <PickSlot label={t('pickMovie1')} items={pool} value={a} onChange={setA} />
            <PickSlot label={t('pickMovie2')} items={pool} value={b} onChange={setB} />
          </div>
          {a && b && (
            <div className="mt-8 space-y-4 glass rounded-2xl p-6">
              <CompareRow a={a} b={b} label="Rating" get={(x) => x.vote_average?.toFixed(1) ?? '—'} />
              <CompareRow a={a} b={b} label="Year" get={(x) => formatYear(getMediaDate(x))} />
              <CompareRow a={a} b={b} label="Popularity" get={(x) => Math.round(x.popularity || 0)} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function PickSlot({ label, items, value, onChange }: {
  label: string;
  items: CompareItem[];
  value: CompareItem | null;
  onChange: (v: CompareItem | null) => void;
}) {
  const poster = value ? posterUrl(value.poster_path ?? null, 'w500') : null;
  return (
    <div className="glass rounded-2xl p-4">
      <p className="text-sm text-text2 mb-2">{label}</p>
      <select
        value={value?.id || ''}
        onChange={(e) => {
          const found = items.find((x) => String(x.id) === e.target.value);
          onChange(found || null);
        }}
        className="w-full bg-bg border border-white/10 rounded-lg px-3 py-2"
      >
        <option value="">—</option>
        {items.map((x) => <option key={x.id} value={x.id}>{getMediaTitle(x)}</option>)}
      </select>
      {value && (
        <div className="mt-4">
          <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-card">
            {poster ? <Image src={poster} alt={getMediaTitle(value)} fill className="object-cover" /> : null}
          </div>
          <p className="text-sm font-semibold mt-2 text-center">{getMediaTitle(value)}</p>
        </div>
      )}
    </div>
  );
}

function CompareRow({ a, b, label, get }: {
  a: CompareItem;
  b: CompareItem;
  label: string;
  get: (x: CompareItem) => string | number;
}) {
  const av = get(a);
  const bv = get(b);
  const num = (v: string | number) => (typeof v === 'number' ? v : Number(v) || 0);
  const aWins = num(av) > num(bv);
  const bWins = num(bv) > num(av);
  return (
    <div>
      <p className="text-xs text-text2 mb-2 text-center">{label}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className={`p-3 rounded-lg text-center font-semibold ${aWins ? 'bg-accent/20 border border-accent/40' : 'bg-white/5'}`}>{av}</div>
        <div className={`p-3 rounded-lg text-center font-semibold ${bWins ? 'bg-accent/20 border border-accent/40' : 'bg-white/5'}`}>{bv}</div>
      </div>
    </div>
  );
}