'use client';
import { useEffect, useState, useCallback } from 'react';
import { X, BookOpen, AlertCircle, LogIn, MessageSquare, Search, Loader2 } from 'lucide-react';
import ModuleCard from './ModuleCard';
import type { System } from '@/lib/api';
import { fetchOverview, fetchModules, fetchFaq, searchModules, type KbOverview, type KbModule } from '@/lib/kb';

type Tab = 'הכרת המערכת' | 'תקלות' | 'כניסה למערכת' | 'פניות נפוצות';
const TABS: { id: Tab; icon: React.ReactNode }[] = [
  { id: 'הכרת המערכת', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'תקלות', icon: <AlertCircle className="h-4 w-4" /> },
  { id: 'כניסה למערכת', icon: <LogIn className="h-4 w-4" /> },
  { id: 'פניות נפוצות', icon: <MessageSquare className="h-4 w-4" /> },
];

interface Props { system: System | null; onClose: () => void; userType: 'משרד' | 'ספק'; initialQuestion?: string; }

// ── Overview Tab ──────────────────────────────────────────
function OverviewTab({ systemId }: { systemId: string }) {
  const [data, setData] = useState<KbOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOverview(systemId).then(setData).catch(console.error).finally(() => setLoading(false));
  }, [systemId]);

  if (loading) return <Loader />;
  if (!data) return <ErrorMsg />;

  return (
    <div className="space-y-5 px-5 py-5">
      <div className="rounded-xl bg-blue-50 px-4 py-4">
        <h3 className="font-bold text-blue-900 mb-1 text-sm">מה זה?</h3>
        <p className="text-sm text-slate-700 leading-relaxed">{data.whatIs}</p>
      </div>

      {data.purpose?.length > 0 && (
        <div>
          <h3 className="font-bold text-slate-700 mb-2 text-sm">מטרות המערכת</h3>
          <ul className="space-y-1.5">
            {data.purpose.map((p, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-600">
                <span className="text-blue-500 mt-0.5">•</span>{p}
              </li>
            ))}
          </ul>
        </div>
      )}

      {data.benefitsFromMinisite?.length > 0 && (
        <div>
          <h3 className="font-bold text-slate-700 mb-2 text-sm">יתרונות</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {data.benefitsFromMinisite.map((b, i) => (
              <div key={i} className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                <p className="font-semibold text-xs text-slate-800">{b.title}</p>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-3">{b.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.whatNotToDo?.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <h3 className="font-bold text-amber-700 mb-2 text-xs">מה המערכת לא עושה</h3>
          <ul className="space-y-1">
            {data.whatNotToDo.map((item, i) => (
              <li key={i} className="text-xs text-amber-800">✗ {item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ── Faults Tab ────────────────────────────────────────────
function FaultsTab({ systemId, initialQ }: { systemId: string; initialQ?: string }) {
  const [query, setQuery] = useState(initialQ ?? '');
  const [modules, setModules] = useState<KbModule[]>([]);
  const [results, setResults] = useState<KbModule[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetchModules(systemId).then(({ modules }) => setModules(modules)).catch(console.error).finally(() => setLoading(false));
  }, [systemId]);

  const handleSearch = useCallback(async (q: string) => {
    setQuery(q);
    if (!q.trim()) { setResults(null); return; }
    setSearching(true);
    try {
      const { results } = await searchModules(systemId, q);
      setResults(results);
    } finally { setSearching(false); }
  }, [systemId]);

  useEffect(() => { if (initialQ) handleSearch(initialQ); }, [initialQ, handleSearch]);

  const display = results ?? modules;

  return (
    <div className="px-4 py-4 space-y-3">
      <div className="relative">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="חפש תקלה, מילת מפתח..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-10 pl-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white transition"
          dir="rtl"
        />
        {searching && <Loader2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-500 animate-spin" />}
      </div>

      {loading ? <Loader /> : (
        <div className="space-y-2">
          {results !== null && (
            <p className="text-xs text-slate-500">{results.length} תוצאות עבור &quot;{query}&quot;</p>
          )}
          {display.length === 0 ? (
            <p className="text-center text-sm text-slate-400 py-8">לא נמצאו תוצאות</p>
          ) : (
            display.map((m) => <ModuleCard key={m.id} module={m} />)
          )}
        </div>
      )}
    </div>
  );
}

// ── Login Tab ─────────────────────────────────────────────
function LoginTab({ systemId }: { systemId: string }) {
  const [data, setData] = useState<KbOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOverview(systemId).then(setData).catch(console.error).finally(() => setLoading(false));
  }, [systemId]);

  if (loading) return <Loader />;
  if (!data) return <ErrorMsg />;

  return (
    <div className="space-y-4 px-5 py-5">
      {data.whatToDo?.length > 0 && (
        <div>
          <h3 className="font-bold text-slate-700 mb-2 text-sm">מה לעשות</h3>
          <ol className="space-y-2">
            {data.whatToDo.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-700">
                <span className="flex-shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-700 text-xs font-bold">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {data.supportRouting && (
        <div>
          <h3 className="font-bold text-slate-700 mb-2 text-sm">פרטי תמיכה</h3>
          <div className="space-y-2">
            {data.supportRouting.technicalSupport && (
              <div className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-3">
                <p className="font-semibold text-xs text-slate-700">{data.supportRouting.technicalSupport.whatFor}</p>
                <p className="text-xs text-slate-500">{data.supportRouting.technicalSupport.email}</p>
                <p className="text-xs text-slate-500">📞 {data.supportRouting.technicalSupport.phone}</p>
                <p className="text-xs text-slate-400">{data.supportRouting.technicalSupport.hours}</p>
              </div>
            )}
            {data.supportRouting.training && (
              <div className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-3">
                <p className="font-semibold text-xs text-slate-700">{data.supportRouting.training.whatFor}</p>
                <p className="text-xs text-slate-500">{data.supportRouting.training.email}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── FAQ Tab ───────────────────────────────────────────────
function FaqTab({ systemId }: { systemId: string }) {
  const [faqs, setFaqs] = useState<{ q: string; a: string }[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaq(systemId).then(setFaqs).catch(console.error).finally(() => setLoading(false));
  }, [systemId]);

  if (loading) return <Loader />;

  return (
    <div className="px-4 py-4 space-y-2">
      {faqs.map((faq, i) => (
        <div key={i} className="rounded-xl border border-slate-200 overflow-hidden">
          <button onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-start justify-between gap-3 px-4 py-3 text-right hover:bg-slate-50 transition">
            <span className="text-sm font-medium text-slate-800">{faq.q}</span>
            <span className="text-slate-400 text-sm">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && (
            <div className="px-4 pb-3">
              <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Helpers ───────────────────────────────────────────────
const Loader = () => (
  <div className="flex justify-center py-12">
    <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
  </div>
);
const ErrorMsg = () => (
  <p className="text-center text-sm text-slate-400 py-8">לא ניתן לטעון את המידע</p>
);

// ── Main Modal ────────────────────────────────────────────
export default function SystemModal({ system, onClose, userType, initialQuestion }: Props) {
  const [tab, setTab] = useState<Tab>('הכרת המערכת');

  useEffect(() => {
    if (!system) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [system, onClose]);

  useEffect(() => {
    if (system && initialQuestion) setTab('תקלות');
  }, [system, initialQuestion]);

  if (!system) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="relative w-full max-w-2xl animate-scale-in overflow-hidden rounded-3xl bg-white shadow-modal" role="dialog" aria-modal="true">
        {/* Header */}
        <div className="bg-gradient-gov px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl">{system.icon}</div>
              <div>
                <h2 className="text-xl font-bold text-white">{system.name}</h2>
                <p className="text-sm text-blue-200">{system.description}</p>
              </div>
            </div>
            <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-xl text-white/70 hover:bg-white/15 hover:text-white transition">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex gap-1 rounded-xl bg-white/10 p-1">
              {TABS.map((t) => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${tab === t.id ? 'bg-white text-primary-700 shadow-sm' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
                  {t.icon}
                  <span className="hidden sm:inline">{t.id}</span>
                </button>
              ))}
            </div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
              {userType === 'משרד' ? '🏛️ משרד' : '🏢 ספק'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white overflow-y-auto" style={{ maxHeight: 520 }}>
          {tab === 'הכרת המערכת' && <OverviewTab systemId={system.id} />}
          {tab === 'תקלות' && <FaultsTab systemId={system.id} initialQ={initialQuestion} />}
          {tab === 'כניסה למערכת' && <LoginTab systemId={system.id} />}
          {tab === 'פניות נפוצות' && <FaqTab systemId={system.id} />}
        </div>
      </div>
    </div>
  );
}
