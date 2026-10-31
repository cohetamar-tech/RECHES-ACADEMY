'use client';
import { search, highlight, type SearchResult } from '@/lib/searchIndex';

const SYSTEM_NAMES: Record<string, string> = {
  yotam: 'יות"ם',
  yahalom: 'יהלום',
  mirav: 'מירב',
  tichur: 'תיכור',
};

interface Props {
  query: string;
  onNavigate: (result: SearchResult) => void;
  onBack: () => void;
}

function renderSnippet(snippet: string, q: string) {
  const highlighted = highlight(snippet.slice(0, 150) + (snippet.length > 150 ? '…' : ''), q);
  const parts = highlighted.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="bg-yellow-200 text-yellow-900 rounded px-0.5 font-semibold not-italic">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function SearchResults({ query, onNavigate, onBack }: Props) {
  const results = search(query);

  return (
    <div className="max-w-3xl mx-auto w-full fade-in-up" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white text-sm font-bold px-4 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all backdrop-blur-sm"
        >
          <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
          חזרה
        </button>
        <p className="text-slate-700 text-sm font-semibold bg-white/60 px-3 py-1 rounded-full">
          {results.length > 0
            ? `${results.length} תוצאות עבור "${query}"`
            : `לא נמצאו תוצאות עבור "${query}"`}
        </p>
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-200 flex items-center justify-center mb-5 text-2xl">🔍</div>
          <p className="text-slate-800 font-bold text-lg mb-1">לא נמצאו תוצאות</p>
          <p className="text-slate-500 text-sm">נסי מילה אחרת או חיפוש קצר יותר</p>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((r) => (
            <button
              key={r.id}
              onClick={() => onNavigate(r)}
              className="w-full text-right bg-white rounded-2xl border border-slate-100 px-5 py-4 shadow-sm hover:shadow-md hover:border-cyan-200 transition-all group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 text-sm mb-1 group-hover:text-cyan-700 transition-colors">
                    {r.title}
                  </p>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {renderSnippet(r.snippet, query)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100 px-2 py-0.5 rounded-full">
                    {SYSTEM_NAMES[r.systemId] ?? r.systemId}
                  </span>
                  <span className="text-[10px] font-bold bg-cyan-50 text-cyan-600 border border-cyan-100 px-2 py-0.5 rounded-full">
                    {r.label}
                  </span>
                  <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-sm">←</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
