'use client';
import { useState, useRef } from 'react';
import { Search, Sparkles, X } from 'lucide-react';

interface Props {
  onSearch: (q: string, userType: 'משרד' | 'ספק') => void;
  userType: 'משרד' | 'ספק';
  isLoading?: boolean;
}

const CHIPS = ['הגשת הזמנה', 'ביטול הזמנה', 'רישום ספק', 'שגיאת כניסה'];

export default function SearchBar({ onSearch, userType, isLoading }: Props) {
  const [q, setQ] = useState('');
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  const submit = (text = q) => {
    if (!text.trim() || isLoading) return;
    onSearch(text.trim(), userType);
  };

  return (
    <div className="w-full">
      <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="relative">
        <div className={`flex items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3.5 shadow-card transition-all duration-300 ${
          focused ? 'border-primary-500 shadow-[0_0_0_4px_rgba(26,86,219,0.1)]' : 'border-slate-200 hover:border-slate-300'
        }`}>
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all ${focused ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
            {isLoading
              ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              : <Search className="h-4 w-4" />
            }
          </div>
          <input
            ref={ref}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="שאל שאלה, חפש תקלה, או הכנס נושא..."
            className="flex-1 bg-transparent text-right text-base text-slate-800 placeholder-slate-400 outline-none"
            dir="rtl"
            disabled={isLoading}
          />
          {q && (
            <button type="button" onClick={() => { setQ(''); ref.current?.focus(); }} className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition">
              <X className="h-4 w-4" />
            </button>
          )}
          <button type="submit" disabled={!q.trim() || isLoading}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">חיפוש חכם</span>
          </button>
        </div>
      </form>
      {!q && (
        <div className="mt-3 flex flex-wrap justify-end gap-2 animate-fade-in">
          <span className="text-xs text-slate-400 self-center">חיפושים נפוצים:</span>
          {CHIPS.map((c) => (
            <button key={c} onClick={() => { setQ(c); submit(c); }}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm transition hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700">
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
