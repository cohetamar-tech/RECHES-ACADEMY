'use client';
import { useEffect, useState } from 'react';

interface System {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: string;
  color: string;
}

interface Props {
  userType: 'משרד' | 'ספק';
  onSystemSelect: (system: { id: string; name: string; description: string; icon: string }) => void;
  onBack: () => void;
}

const SYSTEM_ICONS: Record<string, { emoji: string; gradient: string }> = {
  yotam: { emoji: '📋', gradient: 'from-cyan-400 to-blue-500' },
  yahalom: { emoji: '💎', gradient: 'from-indigo-500 to-purple-600' },
  default: { emoji: '🏛️', gradient: 'from-blue-400 to-blue-600' },
};

export default function SystemsView({ userType, onSystemSelect, onBack }: Props) {
  const [systems, setSystems] = useState<System[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/systems`)
      .then(r => r.json())
      .then(d => setSystems(d.systems || []))
      .catch(() => {
        setSystems([{
          id: 'yotam',
          name: 'מערכת יות"ם',
          description: 'יוצר תבניות מכרז ממשלתיות',
          icon: '📋',
          status: 'active',
          color: '#0ea5e9',
        }]);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto fade-in-up w-full">
      <div className="flex items-center justify-between mb-8 text-white">
        <button onClick={onBack}
          className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition backdrop-blur-sm font-bold">
          → חזרה לתפקידים
        </button>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md border border-white/10">
          {userType === 'משרד' ? '🏛️ מצב משרד' : '🏢 מצב ספק'}
        </span>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-white drop-shadow-sm">בחרו את המערכת הרצויה</h2>
        <p className="text-white/80 mt-2">לחצו על המערכת לפתיחת חומרי הלמידה</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {systems.map((sys) => {
          const iconInfo = SYSTEM_ICONS[sys.id] || SYSTEM_ICONS.default;
          return (
            <div key={sys.id}
              onClick={() => onSystemSelect({ id: sys.id, name: sys.name, description: sys.description, icon: sys.icon || iconInfo.emoji })}
              className="bg-white rounded-3xl p-6 hover-lift cursor-pointer shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full -mr-8 -mt-8 opacity-30 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className={`w-14 h-14 bg-gradient-to-br ${iconInfo.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg text-2xl transform rotate-3 group-hover:rotate-0 transition-transform`}>
                  {sys.icon || iconInfo.emoji}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">{sys.name}</h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{sys.description}</p>
                <div className="w-full py-2 rounded-xl bg-slate-50 text-slate-600 font-semibold text-sm group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors text-center">
                  פתח מדריכים ←
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
