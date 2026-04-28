'use client';

import {
  ClipboardList, Gem, ArrowLeftRight, Building2,
  Utensils, Lightbulb, BarChart2, BookOpen,
  LucideIcon,
} from 'lucide-react';

type UserType = 'משרד' | 'ספק';

export interface SystemItem {
  id: string;
  name: string;
  description: string;
  Icon: LucideIcon;
  from: string;
  to: string;
  accentColor: string;
  glowColor: string;
  gradient: string; // kept for ContentViewer compatibility
}

interface Props {
  userType: UserType;
  onSelect: (system: SystemItem) => void;
  onBack: () => void;
}

export const SYSTEMS: SystemItem[] = [
  {
    id: 'yotam',
    name: 'מערכת יות"ם',
    description: 'כתיבת תבניות מכרז',
    Icon: ClipboardList,
    from: '#22d3ee', to: '#3b82f6',
    accentColor: '#0891b2', glowColor: 'rgba(6,182,212,0.15)',
    gradient: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'yahalom',
    name: 'מערכת יהלום',
    description: 'ה-ERP הממשלתי לרכש ולוגיסטיקה',
    Icon: Gem,
    from: '#818cf8', to: '#a855f7',
    accentColor: '#4f46e5', glowColor: 'rgba(99,102,241,0.15)',
    gradient: 'from-indigo-400 to-purple-500',
  },
  {
    id: 'tichur',
    name: 'מערכת תיחורים דיגיטלית',
    description: 'ניהול הליכי תיחור בין ספקים זכיינים',
    Icon: ArrowLeftRight,
    from: '#34d399', to: '#10b981',
    accentColor: '#059669', glowColor: 'rgba(16,185,129,0.15)',
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    id: 'mirav',
    name: 'מערכת מירב',
    description: 'ניהול ומעקב רכש ממשלתי מרכזי',
    Icon: Building2,
    from: '#64748b', to: '#1e293b',
    accentColor: '#334155', glowColor: 'rgba(71,85,105,0.15)',
    gradient: 'from-slate-500 to-slate-800',
  },
  {
    id: 'hasada',
    name: 'מערכת הסעדה',
    description: 'ניהול שירותי הסעדה הממשלתיים',
    Icon: Utensils,
    from: '#f97316', to: '#ef4444',
    accentColor: '#dc2626', glowColor: 'rgba(239,68,68,0.15)',
    gradient: 'from-orange-400 to-red-500',
  },
  {
    id: 'zira',
    name: 'זירת האתגרים',
    description: 'חדשנות ואתגרים טכנולוגיים ממשלתיים',
    Icon: Lightbulb,
    from: '#fbbf24', to: '#f97316',
    accentColor: '#d97706', glowColor: 'rgba(251,191,36,0.15)',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 'nihul-rechesh',
    name: 'מערכת ניהול הרכש',
    description: 'ניהול מרכזי של תהליכי רכש וחוזים',
    Icon: BarChart2,
    from: '#60a5fa', to: '#2563eb',
    accentColor: '#1d4ed8', glowColor: 'rgba(59,130,246,0.15)',
    gradient: 'from-blue-400 to-blue-700',
  },
  {
    id: 'catalog',
    name: 'קטלוג ממשלתי',
    description: 'קטלוג מוצרים ושירותים מאושרים לרכישה',
    Icon: BookOpen,
    from: '#f472b6', to: '#ec4899',
    accentColor: '#db2777', glowColor: 'rgba(236,72,153,0.15)',
    gradient: 'from-pink-400 to-pink-600',
  },
];

export default function SystemsGrid({ userType, onSelect, onBack }: Props) {
  return (
    <div className="max-w-6xl mx-auto fade-in-up w-full" dir="rtl">

      {/* Top bar */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white text-sm font-bold px-4 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all backdrop-blur-sm"
        >
          <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
          חזרה לבחירת תפקיד
        </button>
        <span className="text-xs text-white/50 font-semibold bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
          {userType === 'משרד' ? '🏛 צד משרד' : '💼 צד ספק'}
        </span>
      </div>

      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-white tracking-tight">בחרו את המערכת הרצויה</h2>
        <p className="text-white/80 mt-2 text-sm font-medium">לחצו על המערכת לפתיחת חומרי הלמידה</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {SYSTEMS.map((sys, i) => {
          const { Icon } = sys;
          return (
            <button
              key={sys.id}
              onClick={() => onSelect(sys)}
              className="sys-card group"
              style={{
                '--glow': sys.glowColor,
                '--accent': sys.accentColor,
                animationDelay: `${i * 0.05}s`,
              } as React.CSSProperties}
            >
              {/* Hover color fill — ultra subtle */}
              <div
                className="absolute inset-0 rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: sys.glowColor.replace(/[\d.]+\)$/, '0.06)') }}
              />

              <div className="relative z-10 p-5 flex flex-col items-center text-center gap-3">
                {/* Icon box */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${sys.from}, ${sys.to})`,
                    boxShadow: `0 6px 20px ${sys.glowColor}`,
                  }}
                >
                  <Icon size={26} color="white" strokeWidth={1.75} />
                </div>

                {/* Name */}
                <div>
                  <h3 className="text-[13.5px] font-bold text-slate-800 leading-snug">
                    {sys.name}
                  </h3>
                  <p className="text-slate-400 text-[11.5px] leading-relaxed mt-1 line-clamp-2">
                    {sys.description}
                  </p>
                </div>

                {/* CTA — colored rectangle */}
                <div
                  className="mt-1 w-full py-1.5 rounded-lg text-[11.5px] font-bold transition-all duration-200"
                  style={{
                    color: sys.accentColor,
                    background: sys.glowColor.replace(/[\d.]+\)$/, '0.07)'),
                  }}
                >
                  התחל למידה
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
