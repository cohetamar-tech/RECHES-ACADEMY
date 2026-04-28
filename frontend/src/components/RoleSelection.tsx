'use client';
import { Building2, Users, Lightbulb } from 'lucide-react';

type UserType = 'משרד' | 'ספק';

interface Props {
  onSelect: (role: UserType) => void;
}

export default function RoleSelection({ onSelect }: Props) {
  return (
    <div className="max-w-5xl mx-auto fade-in-up w-full" dir="rtl">
      <div className="text-center mb-12 text-white">
        <h2 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-md">
          איזה מידע דרוש לך היום?
        </h2>
        <p className="text-xl opacity-90 font-light">
          בחר את הפרופיל שלך לכניסה למדריכי המערכת המותאמים
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Office card */}
        <div
          onClick={() => onSelect('משרד')}
          className="bg-white rounded-3xl p-8 hover-lift cursor-pointer shadow-xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full -mr-10 -mt-10 opacity-50 group-hover:scale-150 transition-transform duration-500" />
          <div className="relative z-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg text-white transform rotate-3 group-hover:rotate-0 transition-transform">
              <Building2 className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">עובדי משרד</h3>
            <p className="text-slate-500 mb-6">חשבים, מנהלי רכש ומורשי חתימה</p>
            <div className="w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors text-center">
              כניסה למרחב משרדי ←
            </div>
          </div>
        </div>

        {/* Supplier card */}
        <div
          onClick={() => onSelect('ספק')}
          className="bg-white rounded-3xl p-8 hover-lift cursor-pointer shadow-xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full -mr-10 -mt-10 opacity-50 group-hover:scale-150 transition-transform duration-500" />
          <div className="relative z-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg text-white transform -rotate-3 group-hover:rotate-0 transition-transform">
              <Users className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">ספקים ויועצים</h3>
            <p className="text-slate-500 mb-6">דיווחי שעות, מכרזים והגשת חשבוניות</p>
            <div className="w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold group-hover:bg-purple-50 group-hover:text-purple-600 transition-colors text-center">
              כניסה למרחב ספקים ←
            </div>
          </div>
        </div>
      </div>

      {/* Daily tip */}
      <div className="max-w-3xl mx-auto">
        <div className="daily-tip-glass">
          <div className="flex gap-6 p-6 items-start" style={{ paddingRight: '2rem' }}>
            <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
              <Lightbulb className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="tip-badge">טיפ יומי</span>
                <span className="text-slate-400 text-sm flex items-center gap-1">
                  מערכת יות&quot;ם
                </span>
              </div>
              <h4 className="text-xl font-black text-slate-800 mb-1">שמירת טיוטה</h4>
              <p className="text-slate-500 leading-relaxed text-sm">
                ניתן לשמור מכרז כטיוטה בכל שלב של הכתיבה ולחזור אליו מאוחר יותר.
                הטיוטה שמורה במערכת עד לפרסום המכרז.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
