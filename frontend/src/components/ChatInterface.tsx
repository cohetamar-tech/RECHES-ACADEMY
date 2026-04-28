'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Copy, Check, AlertTriangle, Bot, User } from 'lucide-react';
import { streamChat } from '@/lib/api';

interface Msg { id: string; role: 'user' | 'assistant'; content: string; streaming?: boolean; escalation?: { needed: boolean; target?: string }; timestamp: string; }
interface Props { systemId: string; systemName: string; tab: string; userType: 'משרד' | 'ספק'; initialPrompt?: string; }

let n = 0;
const uid = () => `m${++n}`;
const now = () => new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });

const STARTERS: Record<string, string> = {
  'הכרת המערכת': 'ספר לי על המערכת – מה היא עושה ואיך מתחילים?',
  'תקלות': 'מהן התקלות הנפוצות ביותר ואיך פותרים אותן?',
  'כניסה למערכת': 'איך נכנסים למערכת לראשונה?',
};

export default function ChatInterface({ systemId, systemName, tab, userType, initialPrompt }: Props) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const abort = useRef<(() => void) | null>(null);

  const scroll = useCallback(() => bottom.current?.scrollIntoView({ behavior: 'smooth' }), []);
  useEffect(() => { scroll(); }, [msgs, scroll]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    setInput('');
    setBusy(true);
    const userMsg: Msg = { id: uid(), role: 'user', content: text.trim(), timestamp: now() };
    const aiMsg: Msg = { id: uid(), role: 'assistant', content: '', streaming: true, timestamp: now() };
    setMsgs((p) => [...p, userMsg, aiMsg]);

    abort.current = await streamChat(
      { question: text.trim(), system_id: systemId, tab, user_type: userType },
      (chunk) => setMsgs((p) => p.map((m) => m.id === aiMsg.id ? { ...m, content: m.content + chunk } : m)),
      (esc) => { setMsgs((p) => p.map((m) => m.id === aiMsg.id ? { ...m, streaming: false, escalation: esc } : m)); setBusy(false); },
      (err) => { setMsgs((p) => p.map((m) => m.id === aiMsg.id ? { ...m, streaming: false, content: m.content || err } : m)); setBusy(false); },
    );
  };

  useEffect(() => { if (initialPrompt) send(initialPrompt); }, []); // eslint-disable-line

  const copy = async (id: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Messages */}
      <div role="log" aria-live="polite" className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{ maxHeight: 420 }}>
        {msgs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-10 text-center animate-fade-in">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-3xl">🤖</div>
            <h3 className="mb-1 font-bold text-slate-700">שאל אותי כל שאלה על {systemName}</h3>
            <div className="mt-4 flex flex-col gap-2 w-full max-w-xs">
              {Object.entries(STARTERS).map(([label, prompt]) => (
                <button key={label} onClick={() => send(prompt)}
                  className="rounded-xl border border-primary-200 bg-primary-50 px-4 py-2.5 text-sm text-primary-700 font-medium hover:bg-primary-100 transition text-right">
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : msgs.map((msg) => (
          <div key={msg.id} className={`flex gap-3 animate-slide-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {msg.role === 'user' ? (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white text-sm">
                <User className="h-4 w-4" />
              </div>
            ) : (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white text-sm shadow-sm"
                style={{ background: 'linear-gradient(135deg, #1a56db 0%, #2563eb 60%, #3b82f6 100%)' }}>
                <Bot className="h-4 w-4" />
              </div>
            )}
            <div className="flex flex-col gap-1 max-w-[85%]">
              <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                <p className="whitespace-pre-wrap">{msg.content}</p>
                {msg.streaming && (
                  <span className="inline-flex items-center gap-1 mr-1 align-text-bottom" aria-label="יותם מקליד">
                    <span className="typing-dot text-current" />
                    <span className="typing-dot text-current" />
                    <span className="typing-dot text-current" />
                  </span>
                )}
              </div>
              <span className="text-[10px] text-slate-400 px-1">{msg.timestamp}</span>
              {msg.escalation?.needed && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm mt-1 animate-slide-up">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <span className="font-semibold text-amber-800">נדרשת העברה לגורם מקצועי</span>
                    {msg.escalation.target && <p className="text-amber-700 mt-0.5">העבר אל: <b>{msg.escalation.target}</b></p>}
                  </div>
                </div>
              )}
              {msg.role === 'assistant' && !msg.streaming && msg.content && (
                <button
                  onClick={() => copy(msg.id, msg.content)}
                  aria-label={copied === msg.id ? 'הטקסט הועתק' : 'העתק הודעה'}
                  className="flex items-center gap-1 self-start text-xs text-slate-400 hover:text-slate-600 transition mt-0.5">
                  {copied === msg.id ? <><Check className="h-3 w-3 text-emerald-500" />הועתק</> : <><Copy className="h-3 w-3" />העתק</>}
                </button>
              )}
            </div>
          </div>
        ))}
        <div ref={bottom} />
      </div>

      {/* Input */}
      <div className="border-t border-slate-100 bg-white px-4 py-3 rounded-b-2xl">
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
            placeholder="כתוב שאלה... (Enter לשליחה)"
            className="flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-right placeholder-slate-400 outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100 transition"
            rows={2} dir="rtl" disabled={busy}
          />
          {busy ? (
            <button type="button" aria-label="עצור תגובה"
              onClick={() => { abort.current?.(); setBusy(false); setMsgs((p) => p.map((m) => m.streaming ? {...m, streaming: false} : m)); }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition">
              <span className="h-3.5 w-3.5 rounded-sm bg-red-600" />
            </button>
          ) : (
            <button type="submit" disabled={!input.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm hover:bg-primary-700 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition">
              <Send className="h-4 w-4" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
