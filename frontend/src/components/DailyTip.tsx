'use client';
import { useEffect, useState } from 'react';
import { Lightbulb, X, RefreshCw } from 'lucide-react';
import { getDailyTip, type Tip } from '@/lib/api';

export default function DailyTip() {
  const [tip, setTip] = useState<Tip | null>(null);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);
  const [spinning, setSpinning] = useState(false);

  const fetch = async (spin = false) => {
    if (spin) setSpinning(true); else setLoading(true);
    const data = await getDailyTip();
    setTip(data);
    setLoading(false); setSpinning(false);
  };

  useEffect(() => { fetch(); }, []);
  if (!visible) return null;

  return (
    <div className="animate-slide-up" role="region" aria-label="טיפ היום">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-gov p-5 shadow-lg">
        <div className="pointer-events-none absolute -top-8 -left-8 h-32 w-32 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -bottom-4 left-16 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-2xl shadow-inner">
            {loading ? <Lightbulb className="h-6 w-6 text-white/80" /> : <span className="text-2xl">{tip?.emoji ?? '💡'}</span>}
          </div>
          <div className="flex-1 min-w-0">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-sm font-bold uppercase tracking-widest text-blue-200">טיפ היום</span>
              {tip?.system_id && (
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold text-white">
                  {tip.system_id === 'yotam' ? 'יותם' : tip.system_id}
                </span>
              )}
            </div>
            {loading ? (
              <div className="space-y-2">
                <div className="h-4 w-3/4 rounded skeleton" />
                <div className="h-4 w-1/2 rounded skeleton" />
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-white/95">{tip?.content}</p>
            )}
          </div>
          <div className="flex shrink-0 flex-col gap-1.5">
            <button onClick={() => setVisible(false)} className="flex h-7 w-7 items-center justify-center rounded-lg text-white/60 hover:bg-white/15 hover:text-white transition">
              <X className="h-4 w-4" />
            </button>
            <button onClick={() => fetch(true)} className="flex h-7 w-7 items-center justify-center rounded-lg text-white/60 hover:bg-white/15 hover:text-white transition">
              <RefreshCw className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
