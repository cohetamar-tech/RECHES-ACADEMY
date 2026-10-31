'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';

interface Props {
  onSearch: (query: string) => void;
  initialQuery?: string;
}

export default function SearchBar({ onSearch, initialQuery = '' }: Props) {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = () => {
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto" dir="rtl">
      <div className="flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-3.5 shadow-xl border border-white/40">
        <button
          onClick={handleSubmit}
          className="text-slate-400 hover:text-cyan-500 transition-colors flex-shrink-0"
        >
          <Search size={20} />
        </button>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="חפש מילה, שלב, תקלה, טיפ..."
          dir="rtl"
          className="flex-1 bg-transparent text-slate-800 placeholder-slate-400 text-sm font-medium outline-none text-right"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="text-slate-300 hover:text-slate-500 transition-colors text-lg leading-none"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
