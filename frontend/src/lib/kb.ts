export interface KbModule {
  id: string;
  kbTitle: string;
  category: { id: string; label: string };
  whenToUse: string[];
  concept: string;
  steps: string[];
  decisionTree: string[];
  agentScript: string;
  escalateWhen: string[];
  ticketFields: string[];
  dont: string[];
  keywords: string[];
  video?: { title: string; index: number };
}

export interface KbOverview {
  whatIs: string;
  purpose: string[];
  whoUses: { governmentOffices: string; suppliers: string };
  benefitsFromMinisite: { title: string; details: string }[];
  faq: { q: string; a: string }[];
  whatToDo: string[];
  whatNotToDo: string[];
  supportRouting: {
    alma?: { whatFor: string; instructions: string; url?: string };
    technicalSupport?: { whatFor: string; email: string; phone: string; hours: string };
    training?: { whatFor: string; email: string };
  };
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function loadKb(systemId: string): Promise<Record<string, unknown>> {
  // Try backend first, fallback to static public files
  try {
    const res = await fetch(`${API_BASE}/api/kb/${systemId}/overview`, { signal: AbortSignal.timeout(2000) });
    if (res.ok) {
      // Backend is available — use it directly via the dedicated endpoints
      return { _useBackend: true } as Record<string, unknown>;
    }
  } catch { /* backend not available */ }
  // Fallback: load static JSON from public/kb/
  const res = await fetch(`/kb/${systemId}.json`);
  if (!res.ok) throw new Error('KB not found');
  return res.json();
}

export async function fetchOverview(systemId: string): Promise<KbOverview> {
  const kb = await loadKb(systemId);
  if ((kb as { _useBackend?: boolean })._useBackend) {
    const res = await fetch(`${API_BASE}/api/kb/${systemId}/overview`);
    if (!res.ok) throw new Error('Failed to load overview');
    return res.json();
  }
  return (kb as { system: { systemBackground: KbOverview } }).system.systemBackground;
}

export async function fetchModules(systemId: string): Promise<{ modules: KbModule[]; categories: { id: string; label: string; moduleIds: string[] }[] }> {
  const kb = await loadKb(systemId);
  if ((kb as { _useBackend?: boolean })._useBackend) {
    const res = await fetch(`${API_BASE}/api/kb/${systemId}/modules`);
    if (!res.ok) throw new Error('Failed to load modules');
    return res.json();
  }
  return {
    modules: (kb as { modules: KbModule[] }).modules ?? [],
    categories: (kb as { categories: { id: string; label: string; moduleIds: string[] }[] }).categories ?? [],
  };
}

export async function searchModules(systemId: string, q: string): Promise<{ results: KbModule[]; total: number }> {
  try {
    const res = await fetch(`${API_BASE}/api/kb/${systemId}/search?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(2000) });
    if (res.ok) return res.json();
  } catch { /* fallback */ }
  // Local search on static data
  const { modules } = await fetchModules(systemId);
  const qLower = q.toLowerCase();
  const results = modules.filter(m =>
    [m.kbTitle, m.concept, ...(m.keywords ?? []), ...(m.whenToUse ?? [])].join(' ').toLowerCase().includes(qLower)
  );
  return { results, total: results.length };
}

export async function fetchFaq(systemId: string): Promise<{ q: string; a: string }[]> {
  const kb = await loadKb(systemId);
  if ((kb as { _useBackend?: boolean })._useBackend) {
    const res = await fetch(`${API_BASE}/api/kb/${systemId}/faq`);
    if (!res.ok) throw new Error('Failed to load FAQ');
    return res.json();
  }
  return (kb as { system: { systemBackground: { faq?: { q: string; a: string }[] } } }).system.systemBackground.faq ?? [];
}
