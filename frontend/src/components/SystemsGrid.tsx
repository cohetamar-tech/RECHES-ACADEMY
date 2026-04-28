'use client';
import { useEffect, useState } from 'react';
import SystemCard from './SystemCard';
import { getSystems, type System } from '@/lib/api';

interface Props { onSystemClick: (s: System) => void; }

function Skeleton() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-card overflow-hidden">
      <div className="h-1.5 w-full bg-slate-200" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between">
          <div className="h-12 w-12 rounded-2xl skeleton" />
          <div className="h-5 w-14 rounded-full skeleton" />
        </div>
        <div className="h-5 w-24 rounded-md skeleton" />
        <div className="h-3.5 w-full rounded skeleton" />
        <div className="h-3.5 w-4/5 rounded skeleton" />
      </div>
    </div>
  );
}

export default function SystemsGrid({ onSystemClick }: Props) {
  const [systems, setSystems] = useState<System[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSystems().then(setSystems).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">מערכות הרכש</h2>
          <p className="text-sm text-slate-500 mt-0.5">{loading ? 'טוען...' : `${systems.length} מערכות`}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger-children">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />)
          : systems.map((s, i) => <SystemCard key={s.id} system={s} onClick={onSystemClick} index={i} />)
        }
      </div>
    </div>
  );
}
