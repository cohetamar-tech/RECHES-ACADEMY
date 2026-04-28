'use client';
import { useEffect, useState } from 'react';
import { X, BookOpen, AlertCircle, LogIn, MessageSquare } from 'lucide-react';
import ChatInterface from './ChatInterface';
import type { System } from '@/lib/api';

type Tab = 'הכרת המערכת' | 'תקלות' | 'כניסה למערכת' | 'פניות נפוצות';
const TABS: { id: Tab; icon: React.ReactNode }[] = [
  { id: 'הכרת המערכת', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'תקלות', icon: <AlertCircle className="h-4 w-4" /> },
  { id: 'כניסה למערכת', icon: <LogIn className="h-4 w-4" /> },
  { id: 'פניות נפוצות', icon: <MessageSquare className="h-4 w-4" /> },
];

interface Props { system: System | null; onClose: () => void; userType: 'משרד' | 'ספק'; initialQuestion?: string; }

export default function SystemModal({ system, onClose, userType, initialQuestion }: Props) {
  const [tab, setTab] = useState<Tab>('הכרת המערכת');
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (!system) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [system, onClose]);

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
          {/* Tabs */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex gap-1 rounded-xl bg-white/10 p-1">
              {TABS.map((t) => (
                <button key={t.id} onClick={() => { setTab(t.id); setKey((k) => k + 1); }}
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

        {/* Chat */}
        <div className="bg-white" style={{ minHeight: 480 }}>
          <ChatInterface
            key={`${system.id}-${tab}-${key}`}
            systemId={system.id}
            systemName={system.name}
            tab={tab}
            userType={userType}
            initialPrompt={initialQuestion}
          />
        </div>
      </div>
    </div>
  );
}
