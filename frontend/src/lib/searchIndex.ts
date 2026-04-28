import {
  yotamOverview,
  yotamFaults,
  yotamLoginSteps,
  yotamLoginIssues,
} from './yotamData';

export interface SearchResult {
  id: string;
  title: string;
  snippet: string;
  systemId: string;
  tab: 'overview' | 'faults' | 'login';
  label: string; // section label e.g. "הכרת המערכת"
}

const ALL_RESULTS: SearchResult[] = [
  // Overview — whatIs
  {
    id: 'overview-whatis',
    title: 'מה המערכת עושה?',
    snippet: yotamOverview.whatIs,
    systemId: 'yotam',
    tab: 'overview',
    label: 'הכרת המערכת',
  },
  // Overview — importantNote
  {
    id: 'overview-note',
    title: 'חשוב לדעת',
    snippet: yotamOverview.importantNote,
    systemId: 'yotam',
    tab: 'overview',
    label: 'הכרת המערכת',
  },
  // Users
  ...yotamOverview.users.map((u) => ({
    id: `user-${u.role}`,
    title: `מי משתמש — ${u.role}`,
    snippet: u.desc,
    systemId: 'yotam',
    tab: 'overview' as const,
    label: 'מי משתמש במערכת',
  })),
  // Purposes
  ...yotamOverview.purposes.map((p, i) => ({
    id: `purpose-${i}`,
    title: 'מה אפשר לעשות במערכת?',
    snippet: p,
    systemId: 'yotam',
    tab: 'overview' as const,
    label: 'יכולות המערכת',
  })),
  // Wizard steps
  ...yotamOverview.wizardSteps.map((s) => ({
    id: `step-${s.number}`,
    title: `שלב ${s.number}: ${s.name}`,
    snippet: s.description,
    systemId: 'yotam',
    tab: 'overview' as const,
    label: '7 שלבים ליצירת מכרז',
  })),
  // Tips
  ...yotamOverview.tips.map((t, i) => ({
    id: `tip-${i}`,
    title: 'טיפ לעבודה יעילה',
    snippet: t,
    systemId: 'yotam',
    tab: 'overview' as const,
    label: 'טיפים',
  })),
  // Faults
  ...yotamFaults.map((f) => ({
    id: `fault-${f.id}`,
    title: f.title,
    snippet: f.steps.join(' | '),
    systemId: 'yotam',
    tab: 'faults' as const,
    label: 'תקלות נפוצות',
  })),
  // Login steps
  ...yotamLoginSteps.map((s, i) => ({
    id: `login-step-${i}`,
    title: `כניסה למערכת — ${s.title}`,
    snippet: s.body + (s.note ? ` ${s.note}` : ''),
    systemId: 'yotam',
    tab: 'login' as const,
    label: 'כניסה למערכת',
  })),
  // Login issues
  ...yotamLoginIssues.map((issue, i) => ({
    id: `login-issue-${i}`,
    title: `בעיית כניסה — ${issue.symptom}`,
    snippet: issue.fix,
    systemId: 'yotam',
    tab: 'login' as const,
    label: 'בעיות כניסה',
  })),
];

export function search(query: string): SearchResult[] {
  if (!query.trim()) return [];
  const words = query.trim().toLowerCase().split(/\s+/);
  return ALL_RESULTS.filter((r) => {
    const text = `${r.title} ${r.snippet} ${r.label}`.toLowerCase();
    return words.every((w) => text.includes(w));
  }).slice(0, 12);
}

export function highlight(text: string, query: string): string {
  if (!query.trim()) return text;
  const words = query.trim().split(/\s+/).filter(Boolean);
  let result = text;
  words.forEach((w) => {
    const re = new RegExp(`(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    result = result.replace(re, '**$1**');
  });
  return result;
}
