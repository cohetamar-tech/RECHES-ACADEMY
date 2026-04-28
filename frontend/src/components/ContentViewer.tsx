'use client';
import { useState, useEffect } from 'react';
import { Search, BookOpen, AlertCircle, LogIn, Heart } from 'lucide-react';
import type { SystemItem } from './SystemsGrid';
import {
  yotamOverview,
  yotamFaults,
  yotamLoginSteps,
  yotamLoginAccessTypes,
  yotamLoginIssues,
  type FaultCard,
  type StepDetail,
} from '@/lib/yotamData';
import {
  yahalomOverview,
  yahalomFaults,
  yahalomLoginSteps,
  yahalomLoginAccessTypes,
  yahalomLoginIssues,
  type Audience,
} from '@/lib/yahalomData';

type Tab = 'overview' | 'faults' | 'login';

interface Props {
  system: SystemItem;
  userType: 'משרד' | 'ספק';
  onBack: () => void;
  initialTab?: Tab;
}

const TAB_CONFIG: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'הכרות עם המערכת', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'faults', label: 'תקלות נפוצות', icon: <AlertCircle className="h-4 w-4" /> },
  { id: 'login', label: 'כניסה למערכת', icon: <LogIn className="h-4 w-4" /> },
];

// ── Generic placeholder for non-yotam systems ─────────────────────────────
function PlaceholderContent({ systemName }: { systemName: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center" dir="rtl">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-5">
        <span className="text-2xl">📖</span>
      </div>
      <p className="text-base font-bold text-slate-700 mb-1">{systemName}</p>
      <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
        חומרי הלמידה למערכת זו נמצאים בהכנה ויתווספו בקרוב.
      </p>
    </div>
  );
}

// ── Step Detail Page ──────────────────────────────────────────────────────────
function StepDetailPage({
  step,
  onBack,
}: {
  step: (typeof yotamOverview.wizardSteps)[0];
  onBack: () => void;
}) {
  const detail = (step as any).detail as StepDetail | undefined;
  return (
    <div className="space-y-5" dir="rtl">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-cyan-600 font-bold hover:text-cyan-800 transition-colors"
      >
        <span>→</span> חזרה לסקירה
      </button>

      <div className="flex gap-4 items-center">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-black text-base flex-shrink-0 shadow-md">
          {step.number}
        </div>
        <div>
          <p className="text-xs text-slate-400 font-semibold">שלב {step.number} מתוך 7</p>
          <h3 className="font-black text-slate-800 text-xl">{step.name}</h3>
        </div>
      </div>

      {detail ? (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm space-y-3">
            <p className="text-slate-700 text-sm leading-relaxed">{detail.intro}</p>
            {(step as any).screenshot && (
              <>
                <img
                  src={(step as any).screenshot}
                  alt={`צילום מסך שלב ${step.number} — ${step.name}`}
                  className="w-full rounded-lg border border-slate-200 shadow-sm"
                />
                {(step as any).tip && (
                  <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-4">
                    <span className="text-amber-500 flex-shrink-0">💡</span>
                    <p className="text-slate-900 text-xs leading-relaxed">{(step as any).tip}</p>
                  </div>
                )}
                {(step as any).screenshot2 && (
                  <>
                    <hr className="border-slate-100 mt-6 mb-4" />
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                        יש לבחור תנאי סף מתוך הרשימה
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                        בלחיצה על + ניתן להוסיף כמה תנאים מאותו הסוג
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                        {'בסיום לחץ על כפתור'}<strong>{'הוספה'}</strong>
                      </li>
                    </ul>
                    <img
                      src={(step as any).screenshot2}
                      alt={`צילום מסך נוסף שלב ${step.number}`}
                      className="w-2/3 rounded-lg border border-slate-200 shadow-sm"
                    />
                  </>
                )}
              </>
            )}
          </div>
          <div>
            <p className="font-bold text-slate-700 text-sm mb-3">מספר דגשים:</p>
            <ul className="space-y-3">
              {detail.notes.map((note, i) => (
                <li key={i}>
                  <div className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    <span>{note.text}</span>
                  </div>
                  {note.subnotes && (
                    <ul className="mt-2 mr-4 space-y-1.5">
                      {note.subnotes.map((sub, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-300 flex-shrink-0" />
                          {sub}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {(step as any).preScreenshotText && (
            <p className="text-slate-600 text-sm">{(step as any).preScreenshotText}</p>
          )}
          {(step as any).screenshot && (
            <img
              src={(step as any).screenshot}
              alt={`צילום מסך שלב ${step.number} — ${step.name}`}
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).postScreenshotText && (
            <div className="space-y-2">
              {((step as any).postScreenshotText as string).split('\n').map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).note && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
              <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                שים לב
              </p>
              <p className="text-slate-700 text-xs leading-relaxed">{(step as any).note}</p>
              {(step as any).noteScreenshot && (
                <img
                  src={(step as any).noteScreenshot}
                  alt="צילום מסך"
                  className="mt-3 max-w-xs w-full rounded-lg shadow-sm"
                />
              )}
            </div>
          )}
          {(step as any).introText && (
            <p className="text-slate-700 text-sm font-medium">{(step as any).introText}</p>
          )}
          {(step as any).step3 && (
            <div className="space-y-3">
              <p className="text-slate-700 text-sm">
                {(step as any).step3.boldText && <strong>{(step as any).step3.boldText}</strong>}
                {(step as any).step3.text}
              </p>
              {(step as any).step3.screenshot && (
                <img
                  src={(step as any).step3.screenshot}
                  alt="צילום מסך"
                  className="w-full rounded-lg border border-slate-200 shadow-sm"
                />
              )}
              {(step as any).step3.postText && (
                <p className="text-slate-700 text-sm">{(step as any).step3.postText}</p>
              )}
              {(step as any).step3.warningNote && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
                  <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                    שים לב
                  </p>
                  <p className="text-slate-700 text-xs leading-relaxed">{(step as any).step3.warningNote}</p>
                </div>
              )}
            </div>
          )}
          {(step as any).step4 && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).step4.text.split('כפתור')[0]}כפתור
              {(step as any).step4.buttonImage && (
                <img
                  src={(step as any).step4.buttonImage}
                  alt="כפתור שלב הבא"
                  className="inline-block rounded border border-slate-200 shadow-sm h-8 align-middle"
                />
              )}
              {(step as any).step4.text.split('כפתור')[1]}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ── Overview tab ──────────────────────────────────────────────────────────────
function OverviewTab() {
  const [activeStep, setActiveStep] = useState<(typeof yotamOverview.wizardSteps)[0] | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeStep]);

  if (activeStep) {
    return <StepDetailPage step={activeStep} onBack={() => setActiveStep(null)} />;
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* What is */}
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{yotamOverview.whatIs}</p>
      </div>

      {/* Important note */}
      <div className="troubleshoot-box">
        <h3 className="font-black text-red-700 mb-2 text-base">חשוב לדעת</h3>
        <p className="text-red-800 text-sm">{yotamOverview.importantNote}</p>
      </div>

      {/* Who uses */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מי משתמש במערכת?</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {yotamOverview.users.map((u) => (
            <div key={u.role} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <p className="font-bold text-slate-800 mb-1">{u.role}</p>
              <p className="text-sm text-slate-500">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Step-by-step wizard */}
      <div>
        <h3 className="font-black text-slate-800 mb-2 text-lg">איך יוצרים תבנית מכרז? — 7 שלבים</h3>
        <p className="text-slate-500 text-sm mb-4">והמערכת מנחה אתכם בסדר קבוע. בכל שלב ניתן לשמור בטיוטה את המכרז ולחזור ולערוך אותו בכל עת.</p>
        <div className="space-y-3">
          {yotamOverview.wizardSteps.map((step) => {
            const hasDetail = !!(step as any).detail;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(step)}
                className="w-full flex gap-4 items-start bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:border-cyan-200 hover:shadow-md transition-all text-right group"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  {step.number}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800 text-sm mb-0.5">{step.name}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                </div>
                <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-sm mt-1 flex-shrink-0">←</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Purposes */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מה אפשר לעשות במערכת?</h3>
        <ul className="space-y-2 text-slate-600">
          {yotamOverview.purposes.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* Tips */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">טיפים לעבודה יעילה</h3>
        <div className="space-y-2">
          {yotamOverview.tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-3 bg-amber-50 rounded-xl px-4 py-3 border border-amber-100">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">💡</span>
              <p className="text-slate-700 text-sm">
                {tip.includes('אייקון') ? (
                  <>
                    {tip.split('אייקון')[0]}אייקון
                    <img src="/screenshots/info.png" alt="אייקון מידע" className="inline-block h-7 align-middle mx-1" />
                    {tip.split('אייקון')[1]}
                  </>
                ) : tip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Faults tab ────────────────────────────────────────────────────────────────
function FaultsTab() {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered: FaultCard[] =
    query.trim() === ''
      ? yotamFaults
      : yotamFaults.filter(
          (f) =>
            f.title.includes(query) ||
            f.category.includes(query) ||
            f.keywords.some((k) => k.includes(query))
        );

  return (
    <div className="space-y-4" dir="rtl">
      {/* Search */}
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpenId(null);
          }}
          placeholder="חפש תקלה, נושא, מילת מפתח..."
          dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm"
        />
      </div>

      {query.trim() !== '' && (
        <p className="text-xs text-slate-500">
          {filtered.length} תוצאות עבור &quot;{query}&quot;
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="text-center text-slate-400 py-12">לא נמצאו תוצאות</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((fault) => (
            <div
              key={fault.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenId(openId === fault.id ? null : fault.id)}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition"
              >
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">
                    {fault.category}
                  </span>
                  <h3 className="font-bold text-slate-800">{fault.title}</h3>
                </div>
                <span className="text-slate-400 text-lg mt-1 flex-shrink-0">
                  {openId === fault.id ? '−' : '+'}
                </span>
              </button>

              {openId === fault.id && (
                <div className="border-t border-slate-100 px-5 py-4 fault-card-body">
                  <p className="text-sm font-bold text-slate-600 mb-3">שלבי טיפול:</p>
                  <ol className="modern-list text-slate-600">
                    {fault.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Login tab ─────────────────────────────────────────────────────────────────
function LoginTab() {
  return (
    <div className="space-y-8" dir="rtl">
      {/* Who can login */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מי יכול להיכנס למערכת?</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tr-xl">סוג משתמש</th>
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tl-xl">דרישת גישה</th>
              </tr>
            </thead>
            <tbody>
              {yotamLoginAccessTypes.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="px-4 py-3 font-semibold text-slate-800 border-b border-slate-100">{row.type}</td>
                  <td className="px-4 py-3 text-slate-600 border-b border-slate-100">{row.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Step by step */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">כניסה ראשונה – שלב אחר שלב</h3>
        <ol className="modern-list text-slate-600">
          {yotamLoginSteps.map((step, i) => (
            <li key={i}>
              <span className="font-bold text-slate-800">{step.title}</span>
              <br />
              <span>{step.body}</span>
              {step.note && (
                <span className="block mt-1 text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-1.5 mt-2">
                  {step.note}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Common login issues */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">בעיות כניסה נפוצות</h3>
        <div className="space-y-2">
          {yotamLoginIssues.map((issue, i) => (
            <div key={i} className="troubleshoot-box flex gap-4 items-start">
              <div className="flex-1">
                <p className="font-bold text-red-800 text-sm">{issue.symptom}</p>
                <p className="text-slate-700 text-sm mt-1">{issue.fix}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support contact */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי קשר ותמיכה</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">טלפון</p>
            <p className="text-sm text-slate-700 font-bold">1-800-500-400</p>
            <p className="text-xs text-slate-400 mt-1">א&apos;-ה&apos; 08:00–17:00</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">אימייל</p>
            <p className="text-sm text-slate-600">support@yotam.gov.il</p>
            <p className="text-xs text-slate-400 mt-1">מענה תוך 24 שעות</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">טופס אינטרנטי</p>
            <p className="text-sm text-slate-600">yotam.gov.il/support</p>
            <p className="text-xs text-slate-400 mt-1">24/7 (מענה בימי עבודה)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Yahalom Overview tab ──────────────────────────────────────────────────────
function YahalomOverviewTab({ userType }: { userType: 'משרד' | 'ספק' }) {
  const [openModule, setOpenModule] = useState<string | null>(null);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState<{ modId: string; stepIdx: number } | null>(null);

  const visibleModules = yahalomOverview.modules.filter((mod) => {
    const aud = (mod as any).audience as Audience | undefined;
    return !aud || aud === 'both' || aud === userType;
  });

  return (
    <div className="space-y-6" dir="rtl">
      {/* What is */}
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{yahalomOverview.whatIs}</p>
      </div>

      {/* Important note */}
      <div className="troubleshoot-box">
        <h3 className="font-black text-red-700 mb-2 text-base">חשוב לדעת</h3>
        <p className="text-red-800 text-sm">{yahalomOverview.importantNote}</p>
      </div>

      {/* Who uses */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מי משתמש במערכת?</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {yahalomOverview.users.map((u) => (
            <div key={u.role} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <p className="font-bold text-slate-800 mb-1">{u.role}</p>
              <p className="text-sm text-slate-500">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modules */}
      <div>
        <h3 className="font-black text-slate-800 mb-2 text-lg">מודולי הלמידה</h3>
        <div className="space-y-3">
          {visibleModules.map((mod) => (
            <div key={mod.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <button
                onClick={() => {
                  setOpenModule(openModule === mod.id ? null : mod.id);
                  setOpenSection(null);
                }}
                className="w-full flex items-center justify-between gap-4 p-4 text-right hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-sm">
                    {visibleModules.indexOf(mod) + 1}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-800 text-sm">{mod.title}</p>
                    {(mod as any).subtitle && <p className="text-xs text-indigo-400 font-medium">{(mod as any).subtitle}</p>}
                    <p className="text-xs text-slate-400">{mod.duration}</p>
                  </div>
                </div>
                <span className="text-slate-400 text-lg">{openModule === mod.id ? '−' : '+'}</span>
              </button>

              {openModule === mod.id && (
                <div className="border-t border-slate-100 px-4 pb-4 space-y-3 pt-3">
                  {mod.sections.map((sec, i) => (
                    <div key={i} className="rounded-xl border border-slate-100 overflow-hidden">
                      <button
                        onClick={() => setOpenSection(openSection === i ? null : i)}
                        className="w-full flex items-center justify-between px-4 py-3 text-right hover:bg-slate-50 transition"
                      >
                        <p className="font-semibold text-slate-700 text-sm">{sec.title}</p>
                        <span className="text-slate-400 text-base">{openSection === i ? '−' : '+'}</span>
                      </button>
                      {openSection === i && (
                        <div className="px-4 pb-4 space-y-3">
                          <p className="text-sm text-slate-600 leading-relaxed">{sec.content}</p>
                          {sec.important && (
                            <div className="troubleshoot-box text-sm text-red-800">
                              <span className="font-bold">שים לב: </span>{sec.important}
                            </div>
                          )}
                          {sec.tips && sec.tips.length > 0 && (
                            <div className="space-y-1.5">
                              {sec.tips.map((tip, j) => (
                                <div key={j} className="flex items-start gap-2 bg-amber-50 rounded-lg px-3 py-2 border border-amber-100">
                                  <span className="text-amber-500 flex-shrink-0">💡</span>
                                  <p className="text-slate-700 text-xs">{tip}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                  {(mod as any).wizardSteps && (mod as any).wizardSteps.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-bold text-slate-500 mb-3 px-1">שלבי העבודה — {(mod as any).wizardSteps.length} שלבים</p>
                      <div className="space-y-2">
                        {(mod as any).wizardSteps.map((step: any, idx: number) => (
                          <button
                            key={idx}
                            onClick={() => setActiveStep(activeStep?.modId === mod.id && activeStep?.stepIdx === idx ? null : { modId: mod.id, stepIdx: idx })}
                            className="w-full flex gap-3 items-start bg-slate-50 hover:bg-indigo-50 rounded-xl border border-slate-100 hover:border-indigo-200 p-3 transition-all text-right group"
                          >
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-black text-xs flex-shrink-0">
                              {step.number}
                            </div>
                            <div className="flex-1">
                              <p className="font-bold text-slate-800 text-sm">{step.name}</p>
                              <p className="text-slate-500 text-xs leading-relaxed mt-0.5">{step.description}</p>
                              {activeStep?.modId === mod.id && activeStep?.stepIdx === idx && (
                                <div className="mt-3 space-y-2">
                                  {step.notes && step.notes.map((note: string, ni: number) => (
                                    <div key={ni} className="flex items-start gap-2 text-xs text-slate-600">
                                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
                                      {note}
                                    </div>
                                  ))}
                                  {step.tip && (
                                    <div className="flex items-start gap-2 bg-amber-50 rounded-lg px-2 py-1.5 border border-amber-100 mt-1">
                                      <span className="text-amber-500 text-xs flex-shrink-0">💡</span>
                                      <p className="text-slate-700 text-xs">{step.tip}</p>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                            <span className="text-slate-300 group-hover:text-indigo-400 transition-colors text-sm mt-0.5 flex-shrink-0">
                              {activeStep?.modId === mod.id && activeStep?.stepIdx === idx ? '−' : '←'}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Purposes */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מה אפשר לעשות במערכת?</h3>
        <ul className="space-y-2 text-slate-600">
          {yahalomOverview.purposes.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* What NOT to do */}
      <div className="troubleshoot-box">
        <h3 className="font-black text-red-700 mb-3 text-base">מה המערכת לא עושה</h3>
        <ul className="space-y-1">
          {yahalomOverview.whatNotToDo.map((item, i) => (
            <li key={i} className="text-red-800 text-sm flex items-start gap-2">
              <span className="mt-0.5 flex-shrink-0">✗</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tips */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">טיפים לעבודה יעילה</h3>
        <div className="space-y-2">
          {yahalomOverview.tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-3 bg-amber-50 rounded-xl px-4 py-3 border border-amber-100">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">💡</span>
              <p className="text-slate-700 text-sm">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Yahalom Faults tab ────────────────────────────────────────────────────────
function YahalomFaultsTab({ userType }: { userType: 'משרד' | 'ספק' }) {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const relevantFaults = yahalomFaults.filter(
    (f) => f.audience === 'both' || f.audience === userType
  );

  const filtered =
    query.trim() === ''
      ? relevantFaults
      : relevantFaults.filter(
          (f) =>
            f.title.includes(query) ||
            f.category.includes(query) ||
            f.keywords.some((k) => k.includes(query))
        );

  return (
    <div className="space-y-4" dir="rtl">
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpenId(null); }}
          placeholder="חפש תקלה, נושא, מילת מפתח..."
          dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm"
        />
      </div>

      {query.trim() !== '' && (
        <p className="text-xs text-slate-500">{filtered.length} תוצאות עבור &quot;{query}&quot;</p>
      )}

      {filtered.length === 0 ? (
        <p className="text-center text-slate-400 py-12">לא נמצאו תוצאות</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((fault) => (
            <div key={fault.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenId(openId === fault.id ? null : fault.id)}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition"
              >
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">
                    {fault.category}
                  </span>
                  <h3 className="font-bold text-slate-800">{fault.title}</h3>
                </div>
                <span className="text-slate-400 text-lg mt-1 flex-shrink-0">
                  {openId === fault.id ? '−' : '+'}
                </span>
              </button>
              {openId === fault.id && (
                <div className="border-t border-slate-100 px-5 py-4 fault-card-body">
                  <p className="text-sm font-bold text-slate-600 mb-3">שלבי טיפול:</p>
                  <ol className="modern-list text-slate-600">
                    {fault.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Yahalom Login tab ─────────────────────────────────────────────────────────
function YahalomLoginTab() {
  return (
    <div className="space-y-8" dir="rtl">
      {/* Who can login */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מי יכול להיכנס למערכת?</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tr-xl">סוג משתמש</th>
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tl-xl">דרישת גישה</th>
              </tr>
            </thead>
            <tbody>
              {yahalomLoginAccessTypes.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="px-4 py-3 font-semibold text-slate-800 border-b border-slate-100">{row.type}</td>
                  <td className="px-4 py-3 text-slate-600 border-b border-slate-100">{row.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Step by step */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">כניסה ראשונה — שלב אחר שלב</h3>
        <ol className="modern-list text-slate-600">
          {yahalomLoginSteps.map((step, i) => (
            <li key={i}>
              <span className="font-bold text-slate-800">{step.title}</span>
              <br />
              <span>{step.body}</span>
              {step.note && (
                <span className="block mt-1 text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-1.5 mt-2">
                  {step.note}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Common login issues */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">בעיות כניסה נפוצות</h3>
        <div className="space-y-2">
          {yahalomLoginIssues.map((issue, i) => (
            <div key={i} className="troubleshoot-box flex gap-4 items-start">
              <div className="flex-1">
                <p className="font-bold text-red-800 text-sm">{issue.symptom}</p>
                <p className="text-slate-700 text-sm mt-1">{issue.fix}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support contact */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי קשר ותמיכה</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">טלפון</p>
            <p className="text-sm text-slate-700 font-bold">02-6664801</p>
            <p className="text-xs text-slate-400 mt-1">א&apos;-ה&apos; 08:00–17:00</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">אימייל</p>
            <p className="text-sm text-slate-600">supportgov@digital.gov.il</p>
            <p className="text-xs text-slate-400 mt-1">מענה תוך 24 שעות</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">מנהל הרכש</p>
            <p className="text-sm text-slate-600">mr.gov.il</p>
            <p className="text-xs text-slate-400 mt-1">פורטל ספקים ומשרדים</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Mirav tabs (loads from static KB) ─────────────────────────────────────────
function MiravOverviewTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/mirav.json').then(r => r.json()).then(d => setData(d.system?.systemBackground)).catch(console.error).finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="flex justify-center py-16"><span className="text-slate-400">טוען...</span></div>;
  if (!data) return <div className="text-center text-slate-400 py-12">לא ניתן לטעון את המידע</div>;
  return (
    <div className="space-y-6" dir="rtl">
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{data.whatIs}</p>
      </div>
      {data.purpose?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">מטרות המערכת</h3>
          <ol className="modern-list text-slate-600">{data.purpose.map((p: string, i: number) => <li key={i}>{p}</li>)}</ol>
        </div>
      )}
      {data.benefitsFromMinisite?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">יתרונות</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.benefitsFromMinisite.map((b: any, i: number) => (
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
          <h3 className="font-black text-red-700 mb-2 text-base">מה לא לעשות</h3>
          <ul className="space-y-1">{data.whatNotToDo.map((item: string, i: number) => <li key={i} className="text-red-800 text-sm">✗ {item}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

function MiravFaultsTab() {
  const [modules, setModules] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/mirav.json').then(r => r.json()).then(d => setModules(d.modules ?? [])).catch(console.error).finally(() => setLoading(false));
  }, []);
  const filtered = query.trim() === '' ? modules : modules.filter(m =>
    [m.kbTitle, m.concept, ...(m.keywords ?? [])].join(' ').includes(query)
  );
  return (
    <div className="space-y-4" dir="rtl">
      <div className="relative">
        <input value={query} onChange={e => { setQuery(e.target.value); setOpenId(null); }} placeholder="חפש תקלה, נושא, מילת מפתח..." dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm" />
      </div>
      {loading ? <div className="text-center py-8 text-slate-400">טוען...</div> : (
        <div className="space-y-3">
          {filtered.map((m: any) => (
            <div key={m.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button onClick={() => setOpenId(openId === m.id ? null : m.id)}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition">
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">{m.category?.label}</span>
                  <h3 className="font-bold text-slate-800">{m.kbTitle}</h3>
                  <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{m.concept}</p>
                </div>
                <span className="text-slate-400 text-lg mt-1">{openId === m.id ? '−' : '+'}</span>
              </button>
              {openId === m.id && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <p className="text-sm font-bold text-slate-600 mb-3">שלבי טיפול:</p>
                  <ol className="modern-list text-slate-600">{m.steps?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ol>
                  {m.dont?.length > 0 && (
                    <div className="mt-3 troubleshoot-box">
                      <p className="font-bold text-red-700 mb-1 text-sm">מה לא לעשות:</p>
                      <ul>{m.dont.map((d: string, i: number) => <li key={i} className="text-red-800 text-sm">✗ {d}</li>)}</ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MiravLoginTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/mirav.json').then(r => r.json()).then(d => setData(d.system?.systemBackground)).catch(console.error).finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="flex justify-center py-16"><span className="text-slate-400">טוען...</span></div>;
  if (!data) return <div className="text-center text-slate-400 py-12">לא ניתן לטעון את המידע</div>;
  return (
    <div className="space-y-6" dir="rtl">
      {data.whatToDo?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">שלבי כניסה למערכת</h3>
          <ol className="modern-list text-slate-600">{data.whatToDo.map((item: string, i: number) => <li key={i}>{item}</li>)}</ol>
        </div>
      )}
      {data.supportRouting?.technicalSupport && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי תמיכה</h3>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">{data.supportRouting.technicalSupport.whatFor}</p>
            <p className="text-sm text-slate-600">{data.supportRouting.technicalSupport.email}</p>
            <p className="text-sm font-bold text-slate-700">📞 {data.supportRouting.technicalSupport.phone}</p>
            <p className="text-xs text-slate-400 mt-1">{data.supportRouting.technicalSupport.hours}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ContentViewer({ system, userType, onBack, initialTab = 'overview' }: Props) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const isYotam = system.id === 'yotam';
  const isYahalom = system.id === 'yahalom';
  const isMirav = system.id === 'mirav';

  return (
    <div className="max-w-5xl mx-auto fade-in-up w-full" dir="rtl">
      {/* Back */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white text-sm font-bold px-4 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all backdrop-blur-sm"
        >
          <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
          חזרה לבחירת מערכת
        </button>
      </div>

      <div className="glass-panel rounded-[2rem] overflow-hidden flex flex-col" style={{ minHeight: 600 }}>
        {/* Hero header */}
        <div className={`p-6 relative overflow-hidden bg-gradient-to-br ${system.gradient}`}>
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row gap-6 justify-between items-center">
            <div className="flex-1">
              <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-white/20 border border-white/20 backdrop-blur-md mb-3 inline-block text-white">
                {userType === 'משרד' ? 'מצב משרד' : 'מצב ספק'}
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-1">{system.name}</h2>
              <p className="text-white/80 text-sm">{system.description}</p>
            </div>
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${system.from}, ${system.to})` }}
            >
              <system.Icon size={30} color="white" strokeWidth={1.75} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b border-slate-100 sticky top-0 z-30 shadow-sm">
          <div className="flex overflow-x-auto px-4 py-2 gap-1">
            {TAB_CONFIG.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`tab-btn flex items-center gap-2 px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all relative ${
                  tab === t.id
                    ? 'active'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content area */}
        <div className="p-6 md:p-10 flex-grow overflow-y-auto bg-white">
          {isYotam ? (
            <>
              {tab === 'overview' && <OverviewTab />}
              {tab === 'faults' && <FaultsTab />}
              {tab === 'login' && <LoginTab />}
            </>
          ) : isYahalom ? (
            <>
              {tab === 'overview' && <YahalomOverviewTab userType={userType} />}
              {tab === 'faults' && <YahalomFaultsTab userType={userType} />}
              {tab === 'login' && <YahalomLoginTab />}
            </>
          ) : isMirav ? (
            <>
              {tab === 'overview' && <MiravOverviewTab />}
              {tab === 'faults' && <MiravFaultsTab />}
              {tab === 'login' && <MiravLoginTab />}
            </>
          ) : (
            <PlaceholderContent systemName={system.name} />
          )}
        </div>
      </div>
    </div>
  );
}
