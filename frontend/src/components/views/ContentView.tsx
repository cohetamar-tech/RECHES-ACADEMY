'use client';
import { useEffect, useState, useCallback } from 'react';
import { Search, Loader2, BookOpen, AlertCircle, LogIn, MessageSquare } from 'lucide-react';
import { fetchOverview, fetchModules, fetchFaq, searchModules, type KbOverview, type KbModule } from '@/lib/kb';

type Tab = 'הכרת המערכת' | 'תקלות' | 'כניסה למערכת' | 'פניות נפוצות';

interface Props {
  system: { id: string; name: string; description: string; icon: string };
  userType: 'משרד' | 'ספק';
  onBack: () => void;
}

const SYSTEM_GRADIENTS: Record<string, string> = {
  yotam: 'from-cyan-400 to-blue-500',
  yahalom: 'from-indigo-500 to-purple-600',
};

export default function ContentView({ system, userType, onBack }: Props) {
  const [tab, setTab] = useState<Tab>('הכרת המערכת');
  const gradient = SYSTEM_GRADIENTS[system.id] || 'from-blue-500 to-indigo-600';

  const TABS = [
    { id: 'הכרת המערכת' as Tab, icon: <BookOpen className="h-4 w-4" /> },
    { id: 'תקלות' as Tab, icon: <AlertCircle className="h-4 w-4" /> },
    { id: 'כניסה למערכת' as Tab, icon: <LogIn className="h-4 w-4" /> },
    { id: 'פניות נפוצות' as Tab, icon: <MessageSquare className="h-4 w-4" /> },
  ];

  return (
    <div className="max-w-5xl mx-auto fade-in-up w-full">
      {/* Back button */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack}
          className="flex items-center gap-2 text-white hover:text-blue-100 font-medium transition-colors bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
          → חזרה למערכות
        </button>
      </div>

      {/* Glass panel */}
      <div className="glass-panel rounded-[2rem] overflow-hidden flex flex-col" style={{ minHeight: 600 }}>
        {/* Hero Header */}
        <div className={`p-6 relative overflow-hidden bg-gradient-to-br ${gradient}`}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="relative z-10 flex flex-col md:flex-row gap-6 justify-between items-center">
            <div className="flex-1">
              <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-white/20 border border-white/20 backdrop-blur-md mb-3 inline-block">
                {userType === 'משרד' ? '🏛️ מצב משרד' : '🏢 מצב ספק'}
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-1">{system.name}</h2>
              <p className="text-white/80 text-sm">{system.description}</p>
            </div>
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl shadow-lg transform rotate-6 flex-shrink-0">
              {system.icon}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b border-slate-100 sticky top-0 z-30 shadow-sm">
          <div className="flex overflow-x-auto px-4 py-2 gap-1">
            {TABS.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all relative ${
                  tab === t.id
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}>
                {t.icon}{t.id}
                {tab === t.id && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full" />}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-10 flex-grow overflow-y-auto bg-white">
          {tab === 'הכרת המערכת' && <OverviewTab systemId={system.id} />}
          {tab === 'תקלות' && <FaultsTab systemId={system.id} />}
          {tab === 'כניסה למערכת' && <LoginTab systemId={system.id} />}
          {tab === 'פניות נפוצות' && <FaqTab systemId={system.id} />}
        </div>
      </div>
    </div>
  );
}

// ── Overview ─────────────────────────────────────────────
function OverviewTab({ systemId }: { systemId: string }) {
  const [data, setData] = useState<KbOverview | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchOverview(systemId).then(setData).catch(console.error).finally(() => setLoading(false));
  }, [systemId]);
  if (loading) return <Spinner />;
  if (!data) return <ErrMsg />;
  return (
    <div className="space-y-6">
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{data.whatIs}</p>
      </div>
      {data.purpose?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">מטרות המערכת</h3>
          <ol className="modern-list text-slate-600">
            {data.purpose.map((p, i) => <li key={i}>{p}</li>)}
          </ol>
        </div>
      )}
      {data.benefitsFromMinisite?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">יתרונות המערכת</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.benefitsFromMinisite.map((b, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                <p className="font-bold text-slate-800 mb-1">{b.title}</p>
                <p className="text-sm text-slate-500">{b.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {data.whatNotToDo?.length > 0 && (
        <div className="troubleshoot-box">
          <h3 className="font-black text-red-700 mb-2">מה המערכת לא עושה</h3>
          <ul className="space-y-1">
            {data.whatNotToDo.map((item, i) => <li key={i} className="text-red-800 text-sm">✗ {item}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

// ── Faults ────────────────────────────────────────────────
function FaultsTab({ systemId }: { systemId: string }) {
  const [query, setQuery] = useState('');
  const [modules, setModules] = useState<KbModule[]>([]);
  const [results, setResults] = useState<KbModule[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [innerTab, setInnerTab] = useState<'steps' | 'script' | 'tree' | 'escalate'>('steps');

  useEffect(() => {
    fetchModules(systemId)
      .then(({ modules }) => setModules(modules))
      .catch(console.error)
      .finally(() => setLoading(false));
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

  const display = results ?? modules;

  const INNER_LABELS: Record<string, string> = {
    steps: 'צעדים',
    script: 'תסריט',
    tree: 'עץ החלטות',
    escalate: 'הסלמה',
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="חפש תקלה, נושא, מילת מפתח..."
          dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm"
        />
        {searching && <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-indigo-500 animate-spin" />}
      </div>

      {results !== null && (
        <p className="text-xs text-slate-500">{results.length} תוצאות עבור &quot;{query}&quot;</p>
      )}

      {loading ? <Spinner /> : (
        <div className="space-y-3">
          {display.length === 0 ? (
            <p className="text-center text-slate-400 py-12">לא נמצאו תוצאות</p>
          ) : display.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button
                onClick={() => { setOpenId(openId === m.id ? null : m.id); setInnerTab('steps'); }}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition">
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">{m.category.label}</span>
                  <h3 className="font-bold text-slate-800">{m.kbTitle}</h3>
                  <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{m.concept}</p>
                </div>
                <span className="text-slate-400 text-lg mt-1">{openId === m.id ? '−' : '+'}</span>
              </button>

              {openId === m.id && (
                <div className="border-t border-slate-100">
                  {/* Inner tabs */}
                  <div className="flex gap-1 px-4 py-2 bg-slate-50 border-b border-slate-100">
                    {(['steps', 'script', 'tree', 'escalate'] as const).map((t) => (
                      <button key={t} onClick={() => setInnerTab(t)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${innerTab === t ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-700'}`}>
                        {INNER_LABELS[t]}
                      </button>
                    ))}
                  </div>

                  <div className="px-5 py-4">
                    {innerTab === 'steps' && (
                      <ol className="modern-list text-slate-600">
                        {m.steps.map((s, i) => <li key={i}>{s}</li>)}
                      </ol>
                    )}
                    {innerTab === 'script' && (
                      <div className="info-box">
                        <p className="text-slate-700 leading-relaxed">{m.agentScript}</p>
                      </div>
                    )}
                    {innerTab === 'tree' && (
                      <div className="space-y-2">
                        {m.decisionTree.map((rule, i) => {
                          const parts = rule.split(' THEN ');
                          return (
                            <div key={i} className="bg-slate-50 rounded-xl px-4 py-3 text-sm">
                              <span className="text-slate-500">{parts[0].replace('IF ', 'אם: ')}</span>
                              {parts[1] && <span className="text-indigo-600 font-semibold"> → {parts[1]}</span>}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {innerTab === 'escalate' && (
                      <div className="space-y-4">
                        {m.escalateWhen.length > 0 && (
                          <div className="troubleshoot-box">
                            <p className="font-bold text-red-700 mb-2">הסלם כאשר:</p>
                            <ul className="space-y-1">
                              {m.escalateWhen.map((e, i) => <li key={i} className="text-sm text-red-800">⚠ {e}</li>)}
                            </ul>
                          </div>
                        )}
                        {m.ticketFields.length > 0 && (
                          <div>
                            <p className="font-bold text-slate-700 mb-2 text-sm">שדות לטיקט:</p>
                            <div className="flex flex-wrap gap-2">
                              {m.ticketFields.map((f, i) => (
                                <span key={i} className="bg-slate-100 text-slate-600 rounded-full px-3 py-1 text-xs">{f}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Login ─────────────────────────────────────────────────
function LoginTab({ systemId }: { systemId: string }) {
  const [data, setData] = useState<KbOverview | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchOverview(systemId).then(setData).catch(console.error).finally(() => setLoading(false));
  }, [systemId]);
  if (loading) return <Spinner />;
  if (!data) return <ErrMsg />;
  return (
    <div className="space-y-6">
      {data.whatToDo?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">שלבי הכניסה למערכת</h3>
          <ol className="modern-list text-slate-600">
            {data.whatToDo.map((item, i) => <li key={i}>{item}</li>)}
          </ol>
        </div>
      )}
      {data.supportRouting && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי יצירת קשר</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.supportRouting.technicalSupport && (
              <div className="info-box">
                <p className="font-bold text-indigo-800 mb-1">{data.supportRouting.technicalSupport.whatFor}</p>
                <p className="text-sm text-slate-600">{data.supportRouting.technicalSupport.email}</p>
                <p className="text-sm font-bold text-slate-700">📞 {data.supportRouting.technicalSupport.phone}</p>
                <p className="text-xs text-slate-400 mt-1">{data.supportRouting.technicalSupport.hours}</p>
              </div>
            )}
            {data.supportRouting.training && (
              <div className="info-box">
                <p className="font-bold text-indigo-800 mb-1">{data.supportRouting.training.whatFor}</p>
                <p className="text-sm text-slate-600">{data.supportRouting.training.email}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── FAQ ───────────────────────────────────────────────────
function FaqTab({ systemId }: { systemId: string }) {
  const [faqs, setFaqs] = useState<{ q: string; a: string }[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchFaq(systemId).then(setFaqs).catch(console.error).finally(() => setLoading(false));
  }, [systemId]);
  if (loading) return <Spinner />;
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <button onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition">
            <span className="font-semibold text-slate-800">{faq.q}</span>
            <span className="text-slate-400 text-lg">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && (
            <div className="px-5 pb-4">
              <p className="text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const Spinner = () => (
  <div className="flex justify-center py-16">
    <Loader2 className="h-7 w-7 text-indigo-500 animate-spin" />
  </div>
);

const ErrMsg = () => (
  <p className="text-center text-slate-400 py-12">לא ניתן לטעון את המידע</p>
);
