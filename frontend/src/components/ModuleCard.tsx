'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp, GitBranch, AlertTriangle, MessageSquare, CheckCircle2, XCircle } from 'lucide-react';
import type { KbModule } from '@/lib/kb';

type InnerTab = 'steps' | 'script' | 'tree' | 'escalate';

export default function ModuleCard({ module }: { module: KbModule }) {
  const [open, setOpen] = useState(false);
  const [innerTab, setInnerTab] = useState<InnerTab>('steps');

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden transition-shadow hover:shadow-md">
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-start justify-between gap-3 px-4 py-4 text-right hover:bg-slate-50 transition"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
              {module.category.label}
            </span>
          </div>
          <h3 className="font-semibold text-slate-800 text-sm">{module.kbTitle}</h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{module.concept}</p>
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-slate-400 flex-shrink-0 mt-1" /> : <ChevronDown className="h-4 w-4 text-slate-400 flex-shrink-0 mt-1" />}
      </button>

      {/* Expanded content */}
      {open && (
        <div className="border-t border-slate-100">
          {/* Inner tabs */}
          <div className="flex gap-1 px-4 pt-3 pb-2 bg-slate-50 border-b border-slate-100">
            {([
              { id: 'steps' as InnerTab, label: 'צעדים', icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
              { id: 'script' as InnerTab, label: 'תסריט', icon: <MessageSquare className="h-3.5 w-3.5" /> },
              { id: 'tree' as InnerTab, label: 'עץ החלטות', icon: <GitBranch className="h-3.5 w-3.5" /> },
              { id: 'escalate' as InnerTab, label: 'הסלמה', icon: <AlertTriangle className="h-3.5 w-3.5" /> },
            ]).map((t) => (
              <button key={t.id} onClick={() => setInnerTab(t.id)}
                className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${innerTab === t.id ? 'bg-white text-blue-700 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-700'}`}>
                {t.icon}{t.label}
              </button>
            ))}
          </div>

          <div className="px-4 py-4">
            {/* Steps */}
            {innerTab === 'steps' && (
              <ol className="space-y-2">
                {module.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-700">
                    <span className="flex-shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}

            {/* Script */}
            {innerTab === 'script' && (
              <div className="rounded-lg bg-blue-50 border-r-4 border-blue-500 px-4 py-3">
                <p className="text-sm text-slate-700 leading-relaxed">{module.agentScript}</p>
              </div>
            )}

            {/* Decision Tree */}
            {innerTab === 'tree' && (
              <ul className="space-y-2">
                {module.decisionTree.map((rule, i) => {
                  const [condition, action] = rule.split(' THEN ');
                  return (
                    <li key={i} className="rounded-lg bg-slate-50 px-3 py-2 text-xs">
                      <span className="font-medium text-slate-500">{condition.replace('IF ', 'אם: ')}</span>
                      {action && <span className="text-blue-700"> {action}</span>}
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Escalation */}
            {innerTab === 'escalate' && (
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-red-600 mb-2">הסלם כאשר:</p>
                  <ul className="space-y-1">
                    {module.escalateWhen.map((item, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700">
                        <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {module.dont.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-red-600 mb-2">אסור:</p>
                    <ul className="space-y-1">
                      {module.dont.map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm text-slate-700">
                          <XCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {module.ticketFields.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-slate-600 mb-2">שדות לטיקט:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {module.ticketFields.map((f, i) => (
                        <span key={i} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{f}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
