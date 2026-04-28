'use client';
import { ChevronLeft, Zap, Clock } from 'lucide-react';
import type { System } from '@/lib/api';

interface Props { system: System; onClick: (s: System) => void; index?: number; }

export default function SystemCard({ system, onClick, index = 0 }: Props) {
  const active = system.status === 'active';
  return (
    <div
      className={`animate-slide-up group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition-all duration-300 ${
        active ? 'cursor-pointer hover:-translate-y-1 hover:shadow-card-hover hover:border-primary-200 active:scale-95' : 'cursor-default opacity-70'
      }`}
      style={{ animationDelay: `${index * 0.06}s` }}
      onClick={() => active && onClick(system)}
      role={active ? 'button' : undefined}
      tabIndex={active ? 0 : undefined}
      aria-label={active ? `כניסה למערכת ${system.name}` : `${system.name} – בפיתוח`}
      onKeyDown={(e) => e.key === 'Enter' && active && onClick(system)}
    >
      {/* Color strip */}
      <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${system.color ?? '#1a56db'} 0%, ${system.color ?? '#1a56db'}cc 70%, transparent 100%)` }} />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:ring-2 group-hover:ring-offset-1"
            style={{
              background: `linear-gradient(135deg, ${system.color ?? '#1a56db'}, ${system.color ?? '#1e40af'})`,
              ['--tw-ring-color' as string]: `${system.color ?? '#1a56db'}55`,
            }}>
            {system.icon}
          </div>
          {active
            ? <span className="badge-active"><Zap className="h-3 w-3" />פעיל</span>
            : <span className="badge-soon"><Clock className="h-3 w-3" />בקרוב</span>
          }
        </div>

        <h3 className="mb-1.5 text-lg font-bold text-slate-800 group-hover:text-primary-700 transition-colors">{system.name}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500">{system.description}</p>

        {active ? (
          <div className="flex items-center justify-end text-primary-600">
            <span className="text-xs font-semibold">כניסה למערכת</span>
            <ChevronLeft className="mr-1 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </div>
        ) : (
          <div className="text-xs text-slate-400">בפיתוח – ייפתח בקרוב</div>
        )}
      </div>
    </div>
  );
}
