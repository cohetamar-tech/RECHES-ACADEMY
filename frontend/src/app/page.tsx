'use client';
import { useState, useCallback } from 'react';
import { GraduationCap, Building2, Users, Bell, HelpCircle } from 'lucide-react';
import DailyTip from '@/components/DailyTip';
import SearchBar from '@/components/SearchBar';
import SystemsGrid from '@/components/SystemsGrid';
import SystemModal from '@/components/SystemModal';
import type { System } from '@/lib/api';

type UserType = 'משרד' | 'ספק';

export default function Home() {
  const [userType, setUserType] = useState<UserType>('משרד');
  const [selected, setSelected] = useState<System | null>(null);
  const [modalQ, setModalQ] = useState<string | undefined>();

  const handleSearch = useCallback((q: string) => {
    setModalQ(q);
    // Open the first active system (yotam) for search
    setSelected({ id: 'yotam', name: 'יותם', description: 'מערכת לניהול ספקים', icon: '🏛️', status: 'active', color: '#1a56db' });
  }, []);

  const handleSystemClick = useCallback((s: System) => { setSelected(s); setModalQ(undefined); }, []);
  const handleClose = useCallback(() => { setSelected(null); setModalQ(undefined); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-gov text-white shadow-sm">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base font-bold leading-tight text-slate-900">אקדמיית הרכש הדיגיטלית</h1>
                <p className="text-xs text-slate-500">מרכז הידע לעובדי הרכש הממשלתי</p>
              </div>
              <h1 className="sm:hidden text-sm font-bold text-slate-900">אקדמיית הרכש</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                {(['משרד', 'ספק'] as UserType[]).map((t) => (
                  <button key={t} onClick={() => setUserType(t)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all duration-200 ${userType === t ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                    {t === 'משרד' ? <Building2 className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
                    {t}
                  </button>
                ))}
              </div>
              <button className="relative flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 transition" aria-label="התראות">
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary-600" />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 transition" aria-label="עזרה">
                <HelpCircle className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-gov px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-white/5" />
        </div>
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {userType === 'משרד' ? 'מצב משרד ממשלתי' : 'מצב ספק'}
          </div>
          <h2 className="mb-3 text-3xl font-extrabold text-white sm:text-4xl animate-slide-up">שלום, במה נוכל לעזור?</h2>
          <p className="mb-8 text-base text-blue-200 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            שאל שאלה, חפש מידע על מערכות הרכש, או קבל עזרה עם תקלות
          </p>
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <SearchBar onSearch={handleSearch} userType={userType} />
          </div>
          <div className="mt-8 flex justify-center gap-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {[{ label: 'מערכות', value: '8' }, { label: 'פניות נענו', value: '2,400+' }, { label: 'עובדים פעילים', value: '340+' }].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs text-blue-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8"><DailyTip /></div>
        <SystemsGrid onSystemClick={handleSystemClick} />
        <div className="mt-12 border-t border-slate-200 pt-8 grid gap-6 sm:grid-cols-3 text-center">
          {[
            { icon: '🛡️', title: 'מאובטח', desc: 'מידע מאוחסן בשרתים ממשלתיים מאובטחים' },
            { icon: '⚡', title: 'מהיר ומדויק', desc: 'תשובות AI עם ידע מעודכן על מערכות הרכש' },
            { icon: '🌐', title: 'זמין תמיד', desc: 'פעיל 24/7 לתמיכה בעובדי המוקד' },
          ].map((i) => (
            <div key={i.title} className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
              <span className="text-2xl">{i.icon}</span>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">{i.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{i.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center">
        <p className="text-xs text-slate-400">אקדמיית הרכש הדיגיטלית &copy; {new Date().getFullYear()} | מינהל הרכש הממשלתי</p>
      </footer>

      <SystemModal system={selected} onClose={handleClose} userType={userType} initialQuestion={modalQ} />
    </div>
  );
}
