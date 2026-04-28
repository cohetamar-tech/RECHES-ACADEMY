const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface System {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'active' | 'coming_soon';
  color?: string;
}

export interface Tip {
  id: string;
  content: string;
  emoji: string;
  system_id: string;
  category?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatStreamParams {
  question: string;
  system_id: string;
  tab: string;
  user_type: 'משרד' | 'ספק';
}

export async function getSystems(): Promise<System[]> {
  try {
    const res = await fetch(`${API_BASE}/api/systems`);
    if (!res.ok) throw new Error('fetch failed');
    const data = await res.json();
    return data.systems ?? data;
  } catch {
    return MOCK_SYSTEMS;
  }
}

export async function getDailyTip(systemId = 'yotam'): Promise<Tip | null> {
  try {
    const res = await fetch(`${API_BASE}/api/tips/daily?system_id=${systemId}`);
    if (!res.ok) throw new Error('fetch failed');
    const data = await res.json();
    return data.tip ?? data;
  } catch {
    return MOCK_TIP;
  }
}

export async function streamChat(
  params: ChatStreamParams,
  onChunk: (text: string) => void,
  onDone: (escalation?: { needed: boolean; target?: string }) => void,
  onError: (err: string) => void,
): Promise<() => void> {
  const controller = new AbortController();

  (async () => {
    try {
      const res = await fetch(`${API_BASE}/api/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
        signal: controller.signal,
      });

      if (!res.ok) { onError(`שגיאת שרת ${res.status}`); return; }

      const reader = res.body?.getReader();
      if (!reader) { onError('אין תשובה מהשרת'); return; }

      const dec = new TextDecoder();
      let buf = '';
      let doneFired = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const evt = JSON.parse(line.slice(6));
            if (evt.type === 'text') onChunk(evt.content);
            else if (evt.type === 'done') { doneFired = true; onDone({ needed: evt.escalation_needed, target: evt.escalation_target }); }
            else if (evt.type === 'error') onError(evt.content);
          } catch { /* skip malformed */ }
        }
      }
      if (!doneFired) onDone();
    } catch (e: unknown) {
      if ((e as Error).name !== 'AbortError') onError((e as Error).message);
    }
  })();

  return () => controller.abort();
}

// Fallback data
const MOCK_SYSTEMS: System[] = [
  { id: 'yotam', name: 'יותם', description: 'מערכת לניהול ספקים ורכש ממשלתי', icon: '🏛️', status: 'active', color: '#1a56db' },
  { id: 'zira', name: 'זירת האתגרים', description: 'פלטפורמה לאתגרי חדשנות', icon: '🚀', status: 'coming_soon', color: '#7c3aed' },
  { id: 'halich', name: 'הליך הרכש', description: 'ניהול תהליכי רכש מקצה לקצה', icon: '📝', status: 'coming_soon', color: '#059669' },
  { id: 'hasaada', name: 'הסעדה', description: 'ניהול חוזי הסעדה', icon: '🍽️', status: 'coming_soon', color: '#d97706' },
  { id: 'yahalom', name: 'יהלום', description: 'הפלטפורמה המרכזית לניהול הליכי רכש ותחרות', icon: '💎', status: 'active', color: '#0891b2' },
  { id: 'mirav', name: 'מירב', description: 'מערכת לניהול תיחורים דינאמיים מקוונים בזמן אמת', icon: '🛒', status: 'active', color: '#dc2626' },
  { id: 'tihhurim', name: 'תיחורים', description: 'ניהול מכרזים ותחרות', icon: '⚖️', status: 'coming_soon', color: '#be185d' },
  { id: 'catalog', name: 'קטלוג', description: 'קטלוג מוצרים מאושרים לרכש', icon: '📚', status: 'coming_soon', color: '#7c3aed' },
];

const MOCK_TIP: Tip = {
  id: 'y01',
  content: 'חיפוש מהיר לפי מספר עוסק: לחץ Ctrl+F בדף רשימת הספקים והקלד 9 ספרות. מהיר יותר מחיפוש לפי שם.',
  emoji: '🔍',
  system_id: 'yotam',
  category: 'quick_tip',
};
