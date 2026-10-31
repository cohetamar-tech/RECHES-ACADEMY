'use client';
import { useState, useEffect } from 'react';
import { Search, BookOpen, AlertCircle, LogIn, Heart, BookMarked } from 'lucide-react';
import type { SystemItem } from './SystemsGrid';
import {
  yotamOverview,
  yotamFaults,
  yotamLoginSteps,
  yotamLoginAccessTypes,
  yotamLoginIssues,
  type FaultCard,
  type StepDetail,
} from '@/lib/yotamData';
import {
  yahalomOverview,
  yahalomFaults,
  yahalomLoginSteps,
  yahalomLoginAccessTypes,
  yahalomLoginIssues,
  type Audience,
} from '@/lib/yahalomData';

type Tab = 'overview' | 'faults' | 'login' | 'glossary';

interface Props {
  system: SystemItem;
  userType: 'משרד' | 'ספק';
  onBack: () => void;
  initialTab?: Tab;
  initialModuleId?: string;
  initialStepNumber?: number;
  initialSectionIndex?: number;
}

const TAB_CONFIG: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'הכרות עם המערכת', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'faults', label: 'תקלות נפוצות', icon: <AlertCircle className="h-4 w-4" /> },
  { id: 'login', label: 'כניסה למערכת', icon: <LogIn className="h-4 w-4" /> },
];

const MIRAV_TAB_CONFIG: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'הכרות עם המערכת', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'faults', label: 'תקלות נפוצות', icon: <AlertCircle className="h-4 w-4" /> },
  { id: 'login', label: 'כניסה למערכת', icon: <LogIn className="h-4 w-4" /> },
  { id: 'glossary', label: 'מילון מונחים', icon: <BookMarked className="h-4 w-4" /> },
];

// ── Generic placeholder for non-yotam systems ─────────────────────────────
function PlaceholderContent({ systemName }: { systemName: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center" dir="rtl">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-5">
        <span className="text-2xl">📖</span>
      </div>
      <p className="text-base font-bold text-slate-700 mb-1">{systemName}</p>
      <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
        חומרי הלמידה למערכת זו נמצאים בהכנה ויתווספו בקרוב.
      </p>
    </div>
  );
}

// ── Step Detail Page ──────────────────────────────────────────────────────────
function StepDetailPage({
  step,
  onBack,
}: {
  step: (typeof yotamOverview.wizardSteps)[0];
  onBack: () => void;
}) {
  const detail = (step as any).detail as StepDetail | undefined;
  return (
    <div className="space-y-5" dir="rtl">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-cyan-600 font-bold hover:text-cyan-800 transition-colors bg-white/95 backdrop-blur-sm shadow-md rounded-full px-4 py-2 border border-cyan-100"
        >
          <span>→</span> חזרה לסקירה
        </button>
      </div>

      <div className="flex gap-4 items-center">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-black text-base flex-shrink-0 shadow-md">
          {step.number}
        </div>
        <div>
          <p className="text-xs text-slate-400 font-semibold">שלב {step.number} מתוך 7</p>
          <h3 className="font-black text-slate-800 text-xl">{step.name}</h3>
        </div>
      </div>

      {detail ? (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm space-y-3">
            {(step as any).preScreenshot && (
              <img
                src={(step as any).preScreenshot}
                alt={`צילום מסך שלב ${step.number}`}
                className="w-full rounded-lg border border-slate-200 shadow-sm"
              />
            )}
            <p className="text-slate-700 text-sm leading-relaxed">{detail.intro}</p>
            {(step as any).screenshot && (
              <>
                <img
                  src={(step as any).screenshot}
                  alt={`צילום מסך שלב ${step.number} — ${step.name}`}
                  className="w-full rounded-lg border border-slate-200 shadow-sm"
                />
                {(step as any).tip && (
                  <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-4">
                    <span className="text-amber-500 flex-shrink-0">💡</span>
                    <p className="text-slate-900 text-xs leading-relaxed">{(step as any).tip}</p>
                  </div>
                )}
                {(step as any).screenshot2 && (
                  <>
                    <hr className="border-slate-100 mt-6 mb-4" />
                    <div className="space-y-1.5 text-sm text-slate-700">
                      <p>2. יש לבחור תנאי סף מתוך הרשימה</p>
                      <p>3. בלחיצה על + ניתן להוסיף כמה תנאים מאותו הסוג</p>
                      <p>4. בסיום לחץ על כפתור <strong>הוספה</strong></p>
                    </div>
                    <img
                      src={(step as any).screenshot2}
                      alt={`צילום מסך נוסף שלב ${step.number}`}
                      className="w-2/3 rounded-lg border border-slate-200 shadow-sm"
                    />
                  </>
                )}
              </>
            )}
          </div>
          <div>
            <p className="font-bold text-slate-700 text-sm mb-3">מספר דגשים:</p>
            <ul className="space-y-3">
              {detail.notes.map((note, i) => (
                <li key={i}>
                  <div className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    <span>{note.text}</span>
                  </div>
                  {note.subnotes && (
                    <ul className="mt-2 mr-4 space-y-1.5">
                      {note.subnotes.map((sub, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-300 flex-shrink-0" />
                          {sub}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {(step as any).saveStep && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).saveStep.text.split('כפתור')[0]}כפתור
              {(step as any).saveStep.buttonImage && (
                <img
                  src={(step as any).saveStep.buttonImage}
                  alt="כפתור שלב הבא"
                  className="inline-block rounded border border-slate-200 shadow-sm align-middle" style={{height:'32px', width:'auto'}}
                />
              )}
              {(step as any).saveStep.text.split('כפתור')[1]}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {(step as any).preScreenshotText && (
            <p className="text-slate-600 text-sm">{(step as any).preScreenshotText}</p>
          )}
          {(step as any).screenshot && (
            <img
              src={(step as any).screenshot}
              alt={`צילום מסך שלב ${step.number} — ${step.name}`}
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).postScreenshotText && (
            <div className="space-y-2">
              {((step as any).postScreenshotText as string).split('\n').map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).note && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
              <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                שים לב
              </p>
              <p className="text-slate-700 text-xs leading-relaxed">{(step as any).note}</p>
              {(step as any).noteScreenshot && (
                <img
                  src={(step as any).noteScreenshot}
                  alt="צילום מסך"
                  className="mt-3 max-w-xs w-full rounded-lg shadow-sm"
                />
              )}
            </div>
          )}
          {(step as any).contentScreenshot && (
            <img
              src={(step as any).contentScreenshot}
              alt="צילום מסך"
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).contentText && (
            <p className="text-slate-700 text-sm leading-relaxed">{(step as any).contentText}</p>
          )}
          {(step as any).step6Step1 && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).step6Step1.text.split('כפתור')[0]}כפתור
              {(step as any).step6Step1.buttonImage && (
                <img
                  src={(step as any).step6Step1.buttonImage}
                  alt="כפתור"
                  className="inline-block rounded border border-slate-200 shadow-sm h-7 align-middle"
                />
              )}
              {(step as any).step6Step1.text.split('כפתור')[1]}
            </p>
          )}
          {(step as any).introText && (
            <p className="text-slate-700 text-sm font-bold">{(step as any).introText}</p>
          )}
          {(step as any).indexationTitle && (
            <p className="text-slate-700 text-sm font-bold">{(step as any).indexationTitle}</p>
          )}
          {(step as any).indexationScreenshot && (
            <img
              src={(step as any).indexationScreenshot}
              alt="צילום מסך הצמדה"
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).indexationText && (
            <p className="text-slate-700 text-sm leading-relaxed">{(step as any).indexationText}</p>
          )}
          {(step as any).indexationSteps && (
            <div className="space-y-2">
              {((step as any).indexationSteps as string[]).map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).indexationBullets && (
            <ul className="space-y-1 mr-4">
              {((step as any).indexationBullets as string[]).map((b: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          )}
          {(step as any).indexationNote && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
              <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                שים לב
              </p>
              <p className="text-slate-700 text-xs leading-relaxed">{(step as any).indexationNote}</p>
            </div>
          )}
          {(step as any).insuranceTitle && (
            <p className="text-slate-700 text-sm font-bold">{(step as any).insuranceTitle}</p>
          )}
          {(step as any).insuranceScreenshot && (
            <img
              src={(step as any).insuranceScreenshot}
              alt="צילום מסך ביטוח"
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).insuranceText && (
            <p className="text-slate-700 text-sm leading-relaxed">{(step as any).insuranceText}</p>
          )}
          {(step as any).insuranceStep4 && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).insuranceStep4.text}
              {(step as any).insuranceStep4.buttonImage && (
                <img
                  src={(step as any).insuranceStep4.buttonImage}
                  alt="כפתור תבנית"
                  className="inline-block rounded border border-slate-200 shadow-sm h-7 align-middle"
                />
              )}
            </p>
          )}
          {(step as any).insuranceStep5 && (
            <p className="text-slate-700 text-sm leading-relaxed">{(step as any).insuranceStep5}</p>
          )}
          {(step as any).insuranceSubText && (
            <p className="text-slate-700 text-sm leading-relaxed">{(step as any).insuranceSubText}</p>
          )}
          {(step as any).insuranceScreenshot1 && (
            <img
              src={(step as any).insuranceScreenshot1}
              alt="צילום מסך ביטוח"
              className="w-1/3 rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).insuranceAgentText && (
            <p className="text-slate-700 text-sm leading-relaxed">{(step as any).insuranceAgentText}</p>
          )}
          {(step as any).insuranceTip && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              <span className="text-amber-500 flex-shrink-0">💡</span>
              <p className="text-slate-900 text-xs leading-relaxed">{(step as any).insuranceTip}</p>
            </div>
          )}
          {(step as any).insuranceNotes && (
            <div className="space-y-2">
              {((step as any).insuranceNotes as string[]).map((note: string, i: number) => (
                <div key={i} className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
                  <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                    שים לב
                  </p>
                  <p className="text-slate-700 text-xs leading-relaxed">{note}</p>
                </div>
              ))}
            </div>
          )}
          {(step as any).step6FinalSteps && (
            <p className="text-slate-700 text-sm leading-relaxed">{(step as any).step6FinalSteps}</p>
          )}
          {(step as any).step6SaveStep && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).step6SaveStep.text.split('כפתור')[0]}כפתור
              {(step as any).step6SaveStep.buttonImage && (
                <img
                  src={(step as any).step6SaveStep.buttonImage}
                  alt="כפתור שלב הבא"
                  className="inline-block rounded border border-slate-200 shadow-sm align-middle" style={{height:'32px', width:'auto'}}
                />
              )}
              {(step as any).step6SaveStep.text.split('כפתור')[1]}
            </p>
          )}
          {(step as any).qualityStep1 && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).qualityStep1.text.split('לחצן')[0]}לחצן
              {(step as any).qualityStep1.buttonImage && (
                <img
                  src={(step as any).qualityStep1.buttonImage}
                  alt="לחצן"
                  className="inline-block rounded border border-slate-200 shadow-sm h-7 align-middle"
                />
              )}
              {(step as any).qualityStep1.text.split('לחצן')[1]}
            </p>
          )}
          {(step as any).qualityScreenshot && (
            <img
              src={(step as any).qualityScreenshot}
              alt="צילום מסך איכות"
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).qualitySteps && (
            <div className="space-y-2">
              {((step as any).qualitySteps as string[]).map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).qualityNote && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
              <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                שים לב
              </p>
              <p className="text-slate-700 text-xs leading-relaxed">{(step as any).qualityNote}</p>
            </div>
          )}
          {(step as any).priceTitle && (
            <p className="text-slate-700 text-sm font-bold">{(step as any).priceTitle}</p>
          )}
          {(step as any).priceScreenshot && (
            <img
              src={(step as any).priceScreenshot}
              alt="צילום מסך מחיר"
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).priceText && (
            <div className="space-y-2">
              {((step as any).priceText as string).split('\n').map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).priceBullets && (
            <ul className="space-y-1 mr-4">
              {((step as any).priceBullets as string[]).map((b: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          )}
          {(step as any).priceScreenshot1 && (
            <img
              src={(step as any).priceScreenshot1}
              alt="צילום מסך מחיר"
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).priceTip && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              <span className="text-amber-500 flex-shrink-0">💡</span>
              <p className="text-slate-900 text-xs leading-relaxed flex items-center gap-1.5 flex-wrap">
                {(step as any).priceTip.text.split('על')[0]}על
                {(step as any).priceTip.buttonImage && (
                  <img
                    src={(step as any).priceTip.buttonImage}
                    alt="כפתור"
                    className="inline-block rounded border border-slate-200 shadow-sm h-6 align-middle"
                  />
                )}
                {(step as any).priceTip.text.split('על')[1]}
              </p>
            </div>
          )}
          {(step as any).priceBullet2 && (
            <ul className="space-y-1 mr-4">
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                {(step as any).priceBullet2}
              </li>
            </ul>
          )}
          {(step as any).priceScreenshot2 && (
            <img
              src={(step as any).priceScreenshot2}
              alt="צילום מסך מחיר"
              className="w-full rounded-lg border border-slate-200 shadow-sm"
            />
          )}
          {(step as any).priceSteps2 && (
            <div className="space-y-2">
              {((step as any).priceSteps2 as string[]).map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).priceBullet3 && (
            <ul className="space-y-1 mr-4">
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                {(step as any).priceBullet3}
              </li>
            </ul>
          )}
          {(step as any).priceSteps3 && (
            <div className="space-y-2">
              {((step as any).priceSteps3 as string[]).map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).priceFinalStep && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).priceFinalStep.text.split('כפתור')[0]}כפתור
              {(step as any).priceFinalStep.buttonImage && (
                <img
                  src={(step as any).priceFinalStep.buttonImage}
                  alt="כפתור שלב הבא"
                  className="inline-block rounded border border-slate-200 shadow-sm align-middle" style={{height:'32px', width:'auto'}}
                />
              )}
              {(step as any).priceFinalStep.text.split('כפתור')[1]}
            </p>
          )}
          {(step as any).step3 && (
            <div className="space-y-3">
              {(step as any).step3.screenshot && (
                <img
                  src={(step as any).step3.screenshot}
                  alt="צילום מסך"
                  className="w-full rounded-lg border border-slate-200 shadow-sm"
                />
              )}
              <p className="text-slate-700 text-sm">
                {(step as any).step3.boldText && <strong>{(step as any).step3.boldText}</strong>}
                {(step as any).step3.text}
              </p>
              {(step as any).step3.postText && (
                <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
                  {(step as any).step3.postScreenshot
                    ? <>
                        {(step as any).step3.postText.split('חדש')[0]}חדש
                        <img
                          src={(step as any).step3.postScreenshot}
                          alt="צילום מסך"
                          className="inline-block rounded border border-slate-200 shadow-sm h-7 align-middle"
                        />
                        {(step as any).step3.postText.split('חדש')[1]}
                      </>
                    : (step as any).step3.postText
                  }
                </p>
              )}
              {(step as any).step3.warningNote && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
                  <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                    שים לב
                  </p>
                  <p className="text-slate-700 text-xs leading-relaxed">{(step as any).step3.warningNote}</p>
                </div>
              )}
            </div>
          )}
          {(step as any).step5 && (
            <div className="space-y-2">
              {((step as any).step5 as string).split('\n').map((line: string, i: number) => (
                <p key={i} className="text-slate-700 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          )}
          {(step as any).highlights && (
            <div className="space-y-2">
              <p className="text-slate-700 text-sm font-bold">{(step as any).highlights.title}</p>
              {(step as any).highlights.intro && (
                <p className="text-slate-700 text-sm">{(step as any).highlights.intro}</p>
              )}
              {(step as any).highlights.bullets && (
                <ul className="space-y-1 mr-4">
                  {((step as any).highlights.bullets as string[]).map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {(step as any).highlights.extra && (
                <div className="flex items-start gap-2 text-sm text-slate-700 mr-4">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  {(step as any).highlights.extra}
                </div>
              )}
            </div>
          )}
          {(step as any).step4 && (
            <p className="text-slate-700 text-sm flex items-center gap-1.5 flex-wrap leading-relaxed">
              {(step as any).step4.text.split('כפתור')[0]}כפתור
              {(step as any).step4.buttonImage && (
                <img
                  src={(step as any).step4.buttonImage}
                  alt="כפתור שלב הבא"
                  className="inline-block rounded border border-slate-200 shadow-sm align-middle" style={{height:'32px', width:'auto'}}
                />
              )}
              {(step as any).step4.text.split('כפתור')[1]}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ── Overview tab ──────────────────────────────────────────────────────────────
function TipsPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-5" dir="rtl">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-cyan-600 font-bold hover:text-cyan-800 transition-colors bg-white/95 backdrop-blur-sm shadow-md rounded-full px-4 py-2 border border-cyan-100"
        >
          <span>→</span> חזרה לסקירה
        </button>
      </div>
      <div className="flex gap-4 items-center">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-white text-xl flex-shrink-0 shadow-md">
          💡
        </div>
        <div>
          <h3 className="font-black text-slate-800 text-xl">טיפים לעבודה יעילה</h3>
        </div>
      </div>
      <ul className="space-y-3">
        {yotamOverview.tips.map((tip, i) => (
          <li key={i} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4 shadow-sm text-sm text-slate-700">
            <span className="text-amber-400 font-black flex-shrink-0">•</span>
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}

function OverviewTab() {
  const [activeStep, setActiveStep] = useState<(typeof yotamOverview.wizardSteps)[0] | null>(null);
  const [showTips, setShowTips] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeStep, showTips]);

  if (showTips) {
    return <TipsPage onBack={() => setShowTips(false)} />;
  }

  if (activeStep) {
    return <StepDetailPage step={activeStep} onBack={() => setActiveStep(null)} />;
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* What is */}
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{yotamOverview.whatIs}</p>
      </div>

      {/* Important note */}
      <div className="troubleshoot-box">
        <h3 className="font-black text-red-700 mb-2 text-base">חשוב לדעת</h3>
        <p className="text-red-800 text-sm">{yotamOverview.importantNote}</p>
      </div>

      {/* Who uses */}
      <div>
        <h3 className="font-black text-slate-800 mb-3 text-lg">מי משתמש במערכת?</h3>
        <div className="flex flex-col divide-y divide-slate-100">
          {yotamOverview.users.map((u) => (
            <div key={u.role} className="flex items-baseline gap-3 py-2.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-1"></span>
              <span className="font-semibold text-slate-800 text-sm">{u.role}</span>
              <span className="text-sm text-slate-500">— {u.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Step-by-step wizard */}
      <div>
        <h3 className="font-black text-slate-800 mb-2 text-lg">איך יוצרים תבנית מכרז? — 7 שלבים</h3>
        <p className="text-slate-500 text-sm mb-4">והמערכת מנחה אתכם בסדר קבוע. בכל שלב ניתן לשמור בטיוטה את המכרז ולחזור ולערוך אותו בכל עת.</p>
        <div className="space-y-3">
          <button
            onClick={() => setShowTips(true)}
            className="w-full flex gap-4 items-start bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:border-amber-200 hover:shadow-md transition-all text-right group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-lg flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              💡
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-800 text-sm mb-0.5">טיפים לעבודה יעילה</p>
              <p className="text-slate-500 text-xs leading-relaxed">המלצות לעבודה נכונה ויעילה במערכת</p>
            </div>
            <span className="text-slate-300 group-hover:text-amber-400 transition-colors text-sm mt-1 flex-shrink-0">←</span>
          </button>

          {yotamOverview.wizardSteps.map((step) => {
            const hasDetail = !!(step as any).detail;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(step)}
                className="w-full flex gap-4 items-start bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:border-cyan-200 hover:shadow-md transition-all text-right group"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  {step.number}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800 text-sm mb-0.5">{step.name}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                </div>
                <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-sm mt-1 flex-shrink-0">←</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Purposes */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מה אפשר לעשות במערכת?</h3>
        <ul className="space-y-2 text-slate-600">
          {yotamOverview.purposes.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

// ── Faults tab ────────────────────────────────────────────────────────────────
function FaultsTab() {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered: FaultCard[] =
    query.trim() === ''
      ? yotamFaults
      : yotamFaults.filter(
          (f) =>
            f.title.includes(query) ||
            f.category.includes(query) ||
            f.keywords.some((k) => k.includes(query))
        );

  return (
    <div className="space-y-4" dir="rtl">
      {/* Search */}
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpenId(null);
          }}
          placeholder="חפש תקלה, נושא, מילת מפתח..."
          dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm"
        />
      </div>

      {query.trim() !== '' && (
        <p className="text-xs text-slate-500">
          {filtered.length} תוצאות עבור &quot;{query}&quot;
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="text-center text-slate-400 py-12">לא נמצאו תוצאות</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((fault) => (
            <div
              key={fault.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenId(openId === fault.id ? null : fault.id)}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition"
              >
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">
                    {fault.category}
                  </span>
                  <h3 className="font-bold text-slate-800">{fault.title}</h3>
                </div>
                <span className="text-slate-400 text-lg mt-1 flex-shrink-0">
                  {openId === fault.id ? '−' : '+'}
                </span>
              </button>

              {openId === fault.id && (
                <div className="border-t border-slate-100 px-5 py-4 fault-card-body">
                  <p className="text-sm font-bold text-slate-600 mb-3">שלבי טיפול:</p>
                  <ol className="modern-list text-slate-600">
                    {fault.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Login tab ─────────────────────────────────────────────────────────────────
function LoginTab() {
  return (
    <div className="space-y-8" dir="rtl">
      {/* Who can login */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מי יכול להיכנס למערכת?</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tr-xl">סוג משתמש</th>
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tl-xl">דרישת גישה</th>
              </tr>
            </thead>
            <tbody>
              {yotamLoginAccessTypes.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="px-4 py-3 font-semibold text-slate-800 border-b border-slate-100">{row.type}</td>
                  <td className="px-4 py-3 text-slate-600 border-b border-slate-100">{row.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Step by step */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">כניסה ראשונה – שלב אחר שלב</h3>
        <ol className="modern-list text-slate-600">
          {yotamLoginSteps.map((step, i) => (
            <li key={i}>
              <span className="font-bold text-slate-800">{step.title}</span>
              <br />
              <span>{step.body}</span>
              {step.note && (
                <span className="block mt-1 text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-1.5 mt-2">
                  {step.note}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Common login issues */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">בעיות כניסה נפוצות</h3>
        <div className="space-y-2">
          {yotamLoginIssues.map((issue, i) => (
            <div key={i} className="troubleshoot-box flex gap-4 items-start">
              <div className="flex-1">
                <p className="font-bold text-red-800 text-sm">{issue.symptom}</p>
                <p className="text-slate-700 text-sm mt-1">{issue.fix}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support contact */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי קשר ותמיכה</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">טלפון</p>
            <p className="text-sm text-slate-700 font-bold">1-800-500-400</p>
            <p className="text-xs text-slate-400 mt-1">א&apos;-ה&apos; 08:00–17:00</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">אימייל</p>
            <p className="text-sm text-slate-600">support@yotam.gov.il</p>
            <p className="text-xs text-slate-400 mt-1">מענה תוך 24 שעות</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">טופס אינטרנטי</p>
            <p className="text-sm text-slate-600">yotam.gov.il/support</p>
            <p className="text-xs text-slate-400 mt-1">24/7 (מענה בימי עבודה)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Yahalom Overview tab ──────────────────────────────────────────────────────
function YahalomOverviewTab({ userType, yahalomModel = null, initialModuleId, initialStepNumber, initialSectionIndex }: { userType: 'משרד' | 'ספק'; yahalomModel?: string | null; initialModuleId?: string; initialStepNumber?: number; initialSectionIndex?: number }) {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [openModule, setOpenModule] = useState<string | null>(null);
  const [openSection, setOpenSection] = useState<string | null>(null); // key: `${modId}-${i}`
  const [activeStep, setActiveStep] = useState<{ step: any; totalSteps: number } | null>(null);
  const [showTips, setShowTips] = useState<any>(false);

  useEffect(() => {
    if (!initialModuleId) return;
    const mod = yahalomOverview.modules.find((m: any) => m.id === initialModuleId);
    if (!mod) return;
    if (initialStepNumber) {
      const steps = (mod as any).wizardSteps as any[] | undefined;
      if (steps) {
        const step = steps.find((s: any) => s.number === initialStepNumber);
        if (step) setActiveStep({ step, totalSteps: steps.length });
      }
    } else {
      // section result — open the module accordion and specific section
      setOpenModule(initialModuleId);
      if (initialSectionIndex !== undefined) {
        setOpenSection(`${initialModuleId}-${initialSectionIndex}`);
      }
      setTimeout(() => {
        const sectionKey = initialSectionIndex !== undefined ? `${initialModuleId}-${initialSectionIndex}` : null;
        const el = document.getElementById(sectionKey ? `sec-${sectionKey}` : `mod-${initialModuleId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else {
          const mod = document.getElementById(`mod-${initialModuleId}`);
          if (mod) mod.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  }, [initialModuleId, initialStepNumber, initialSectionIndex]);

  function renderTipText(text: string) {
    return text.split(/(\*|ⓘ)/g).map((part, i) => {
      if (part === '*') return <span key={i} className="text-red-500 font-bold">*</span>;
      if (part === 'ⓘ') return <span key={i} className="text-blue-500 font-bold">ⓘ</span>;
      return part;
    });
  }

  if (showTips) {
    return (
      <div className="space-y-5" dir="rtl">
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={() => setShowTips(false)}
            className="flex items-center gap-1.5 text-sm text-cyan-600 font-bold hover:text-cyan-800 transition-colors bg-white/95 backdrop-blur-sm shadow-md rounded-full px-4 py-2 border border-cyan-100"
          >
            <span>→</span> חזרה לסקירה
          </button>
        </div>
        <div className="flex gap-4 items-center">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-white text-xl flex-shrink-0 shadow-md">
            💡
          </div>
          <h3 className="font-black text-slate-800 text-xl">טיפים לעבודה יעילה</h3>
        </div>
        <ul className="space-y-3">
          {showTips?.workflowTips?.map((parts: any[], i: number) => (
            <li key={`mod-${i}`} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4 shadow-sm text-sm text-slate-700">
              <span className="text-amber-400 font-black flex-shrink-0">•</span>
              <span className="flex items-center gap-1 flex-wrap">
                {parts.map((p: any, j: number) =>
                  p.buttonImage ? <img key={j} src={p.buttonImage} alt="" className="h-6 inline-block align-middle" /> :
                  p.bold ? <strong key={j}>{p.bold}</strong> :
                  <span key={j}>{renderTipText(p.text)}</span>
                )}
              </span>
            </li>
          ))}
          {(!showTips?.workflowTips) && yahalomOverview.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4 shadow-sm text-sm text-slate-700">
              <span className="text-amber-400 font-black flex-shrink-0">•</span>
              <span>{renderTipText(tip)}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (activeStep) {
    const { step, totalSteps } = activeStep;
    return (
      <div className="space-y-5" dir="rtl">
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={() => setActiveStep(null)}
            className="flex items-center gap-1.5 text-sm text-cyan-600 font-bold hover:text-cyan-800 transition-colors bg-white/95 backdrop-blur-sm shadow-md rounded-full px-4 py-2 border border-cyan-100"
          >
            <span>→</span> חזרה לסקירה
          </button>
        </div>
        <div className="flex gap-4 items-center">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-black text-base flex-shrink-0 shadow-md">
            {step.number}
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold">שלב {step.number} מתוך {totalSteps}</p>
            <h3 className="font-black text-slate-800 text-xl">{step.name}</h3>
          </div>
        </div>
        <div className="space-y-4">
          {step.preScreenshotText && <p className="text-slate-600 text-sm">{step.preScreenshotText}</p>}
          {step.screenshot && (
            <img src={step.screenshot} alt={step.name} className="w-full rounded-lg border border-slate-200 shadow-sm" />
          )}
          {step.notes?.length > 0 && (
            <ul className="space-y-2">
              {step.notes.map((note: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  {note}
                </li>
              ))}
            </ul>
          )}
          {step.note && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
              <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                שים לב
              </p>
              <p className="text-slate-700 text-xs leading-relaxed">{step.note}</p>
            </div>
          )}
          {step.tip && (
            <div className="flex items-start gap-2 bg-amber-50 rounded-xl px-4 py-3 border border-amber-100">
              <span className="text-amber-500 flex-shrink-0">💡</span>
              <p className="text-slate-700 text-sm">{step.tip}</p>
            </div>
          )}
          {step.postContent?.map((item: any, i: number) => {
            if (item.type === 'text') return <p key={i} className="text-slate-600 text-sm">{item.text}</p>;
            if (item.type === 'small-text') return <p key={i} className="text-slate-400 text-xs">{item.text}</p>;
            if (item.type === 'image') return <img key={i} src={item.src} alt="" className={`rounded-lg border border-slate-200 shadow-sm ${item.tiny ? 'w-1/4' : item.small ? 'w-1/2' : 'w-full'}`} />;
            if (item.type === 'button-line') return (
              <p key={i} className="text-slate-700 text-sm flex items-center gap-2 flex-wrap">
                {item.text}
                <img src={item.buttonImage} alt="כפתור" className="inline-block rounded border border-slate-200 shadow-sm align-middle" style={{height:'32px', width:'auto'}} />
              </p>
            );
            if (item.type === 'table') return (
              <div key={i} className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="w-full text-sm text-right" dir="rtl">
                  <thead>
                    <tr className="bg-indigo-50">
                      {item.headers.map((h: string, j: number) => (
                        <th key={j} className="px-3 py-2 font-bold text-indigo-800 border-b border-slate-200 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {item.rows.map((row: string[], j: number) => (
                      <tr key={j} className={j % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                        {row.map((cell: string, k: number) => (
                          <td key={k} className="px-3 py-2 border-b border-slate-100 text-slate-700 align-top">
                            {cell.split('\n').map((line: string, l: number) =>
                              line.startsWith('💡') ? (
                                <div key={l} className="mt-1.5 flex items-start gap-1.5 bg-amber-50 rounded-lg px-2 py-1.5 border border-amber-100">
                                  <span className="text-amber-500 text-xs flex-shrink-0">💡</span>
                                  <p className="text-xs text-slate-700">{line.slice(2).trim()}</p>
                                </div>
                              ) : line.startsWith('⚠') ? (
                                <div key={l} className="mt-1.5 bg-rose-50 border border-rose-200 rounded-lg px-2 py-1.5">
                                  <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1"><Heart className="h-3 w-3" />שים לב</p>
                                  <p className="text-xs text-slate-700">{line.slice(1).trim()}</p>
                                </div>
                              ) : (
                                <p key={l} className={`flex items-center gap-1 flex-wrap ${l > 0 ? 'mt-1 text-xs' : 'text-xs'}`}>
                                  {line.split(/(\[IMG:[^\]]+\])/g).map((part: string, m: number) =>
                                    part.startsWith('[IMG:') ? (
                                      <img key={m} src={part.slice(5, -1)} alt="" className="h-6 inline-block align-middle" />
                                    ) : part
                                  )}
                                </p>
                              )
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
            if (item.type === 'tip') return (
              <div key={i} className="flex items-start gap-2 bg-amber-50 rounded-xl px-4 py-3 border border-amber-100">
                <span className="text-amber-500 flex-shrink-0 mt-0.5">💡</span>
                <div className="text-slate-700 text-sm space-y-1">
                  {item.lines.map((line: any, li: number) => (
                    <p key={li} className="flex items-center gap-1 flex-wrap leading-relaxed">
                      {line.parts.map((part: any, pi: number) =>
                        part.buttonImage
                          ? <img key={pi} src={part.buttonImage} alt="כפתור" className="inline-block rounded border border-slate-200 shadow-sm align-middle" style={{height:'32px', width:'auto'}} />
                          : part.bold
                          ? <strong key={pi}>{part.bold}</strong>
                          : <span key={pi}>{part.text}</span>
                      )}
                    </p>
                  ))}
                </div>
              </div>
            );
            if (item.type === 'bullets') return (
              <ul key={i} className="space-y-1.5">
                {item.items.map((bullet: string, bi: number) => (
                  <li key={bi} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            );
            if (item.type === 'line') return (
              <p key={i} className="text-slate-700 text-sm flex items-center gap-1 flex-wrap leading-relaxed">
                {item.parts.map((part: any, pi: number) =>
                  part.buttonImage
                    ? <img key={pi} src={part.buttonImage} alt="כפתור" className="inline-block rounded border border-slate-200 shadow-sm align-middle" style={{height:'36px', width:'auto'}} />
                    : part.bold
                    ? <strong key={pi}>{part.bold}</strong>
                    : <span key={pi}>{part.text}</span>
                )}
              </p>
            );
            if (item.type === 'important') return (
              <div key={i} className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
                <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                  שים לב
                </p>
                <p className="text-sm text-slate-700">{item.text}</p>
              </div>
            );
            return null;
          })}
        </div>
      </div>
    );
  }

  const MODEL_IDS    = ['tiva', 'memucan', 'mekotzar'];
  const INTRO_IDS    = ['intro'];
  const OFFICE_IDS   = ['create-request', 'manage-active-request', 'answer-clarification-questions', 'evaluate-select-winner', 'replace-winner', 'export-summary-document'];
  const SUPPLIER_IDS = ['supplier-registration', 'submit-short-process', 'submit-digital-box', 'submit-fast-tender', 'supplier-my-area', 'clarification-questions-supplier'];
  const TOOL_IDS     = ['clear-cache', 'sign-pdf', 'split-pdf'];

  const limitBadges: Record<string, string> = {
    tiva:     'ללא הגבלת סכום',
    memucan:  'עד 400,000 ₪',
    mekotzar: 'עד 100,000 ₪',
  };

  type ModelColor = { from: string; to: string; badge: string; ring: string; bg: string; dot: string };
  const modelColors: Record<string, ModelColor> = {
    tiva:     { from: '#818cf8', to: '#6366f1', badge: 'bg-indigo-100 text-indigo-700',  ring: 'border-indigo-400',  bg: 'bg-indigo-50',  dot: 'bg-indigo-400' },
    memucan:  { from: '#a78bfa', to: '#7c3aed', badge: 'bg-purple-100 text-purple-700',  ring: 'border-purple-400',  bg: 'bg-purple-50',  dot: 'bg-purple-400' },
    mekotzar: { from: '#34d399', to: '#059669', badge: 'bg-emerald-100 text-emerald-700', ring: 'border-emerald-400', bg: 'bg-emerald-50', dot: 'bg-emerald-400' },
  };

  const allModules   = yahalomOverview.modules;
  const modelModules = allModules.filter(m => MODEL_IDS.includes(m.id));
  const introModules    = allModules.filter(m => INTRO_IDS.includes(m.id));
  const officeModules   = allModules.filter(m => OFFICE_IDS.includes(m.id));
  const supplierModules = allModules.filter(m => SUPPLIER_IDS.includes(m.id));
  const toolModules     = allModules.filter(m => TOOL_IDS.includes(m.id));

  // סינון מודולי משרד לפי המודל הנבחר (models[] שהוגדר ב-yahalomData)
  const filteredOfficeModules = yahalomModel
    ? officeModules.filter(m => {
        const mods = (m as any).models as string[] | undefined;
        return !mods || mods.includes(yahalomModel);
      })
    : officeModules;

  // ── shared sub-renderers ──────────────────────────────────────────────────

  function renderSections(mod: typeof allModules[0]) {
    return mod.sections.map((sec, i) => {
      const key = `${mod.id}-${i}`;
      return (
        <div key={i} id={`sec-${key}`} className="rounded-xl border border-slate-100 overflow-hidden">
          <button
            onClick={() => setOpenSection(openSection === key ? null : key)}
            className="w-full flex items-center justify-between px-4 py-3 text-right hover:bg-slate-50 transition"
          >
            <p className="font-semibold text-slate-700 text-sm">{sec.title}</p>
            <span className="text-slate-400 text-base">{openSection === key ? '−' : '+'}</span>
          </button>
          {openSection === key && (
            <div className="px-4 pb-4 space-y-3">
              {(sec as any).content && <p className="text-sm text-slate-600 leading-relaxed">{(sec as any).content}</p>}
              {(sec as any).list && (sec as any).list.length > 0 && (
                <ul className="space-y-1.5">
                  {(sec as any).list.map((item: string, j: number) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {sec.important && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 shadow-sm">
                  <p className="text-xs font-bold text-rose-600 mb-0.5 flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                    שים לב
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">{sec.important}</p>
                </div>
              )}
              {(sec as any).tips && (sec as any).tips.length > 0 && (
                <div className="space-y-1.5">
                  {(sec as any).tips.map((tip: string, j: number) => (
                    <div key={j} className="flex items-start gap-2 bg-amber-50 rounded-lg px-3 py-2 border border-amber-100">
                      <span className="text-amber-500 flex-shrink-0">💡</span>
                      <p className="text-slate-700 text-xs">{tip}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      );
    });
  }

  function renderWizardSteps(mod: typeof allModules[0]) {
    const steps = (mod as any).wizardSteps as any[] | undefined;
    if (!steps?.length) return null;
    const wizardTitle = (mod as any).wizardTitle as string | undefined;
    return (
      <div className="mt-4 pt-4 border-t border-slate-100">
        {wizardTitle ? (
          <>
            <h3 className="font-black text-slate-800 mb-2 text-lg">{wizardTitle} — {steps.length} שלבים</h3>
            <p className="text-slate-500 text-sm mb-4">המערכת מנחה אתכם בסדר קבוע. בכל שלב ניתן לשמור בטיוטה את המכרז ולחזור ולערוך אותו בכל עת.</p>
          </>
        ) : (
          <p className="text-xs font-bold text-slate-500 mb-3 px-1">שלבי העבודה — {steps.length} שלבים</p>
        )}
        <div className="space-y-3">
          {wizardTitle && (
            <button
              onClick={() => setShowTips(mod)}
              className="w-full flex gap-4 items-start bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:border-amber-200 hover:shadow-md transition-all text-right group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-lg flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                💡
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800 text-sm mb-0.5">טיפים לעבודה יעילה</p>
                <p className="text-slate-500 text-xs leading-relaxed">המלצות לעבודה נכונה ויעילה במערכת</p>
              </div>
              <span className="text-slate-300 group-hover:text-amber-400 transition-colors text-sm mt-1 flex-shrink-0">←</span>
            </button>
          )}
          {steps.map((step: any, idx: number) => (
            <button
              key={idx}
              onClick={() => setActiveStep({ step, totalSteps: steps.length })}
              className="w-full flex gap-4 items-start bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:border-cyan-200 hover:shadow-md transition-all text-right group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                {step.number}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800 text-sm">{step.name}</p>
                <p className="text-slate-500 text-xs leading-relaxed mt-0.5">{step.description}</p>
              </div>
              <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-sm mt-1 flex-shrink-0">←</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  function renderAccordionGroup(modules: typeof allModules, accentFrom = '#818cf8', accentTo = '#6366f1') {
    return (
      <div className="space-y-2">
        {modules.map((mod, idx) => (
          <div key={mod.id} id={`mod-${mod.id}`} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <button
              onClick={() => {
                setOpenModule(openModule === mod.id ? null : mod.id);
                setOpenSection(null);
              }}
              className="w-full flex items-center justify-between gap-4 p-4 text-right hover:bg-slate-50 transition"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-xs flex-shrink-0 shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})` }}
                >
                  {idx + 1}
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800 text-sm">{mod.title}</p>
                  {(mod as any).subtitle && <p className="text-xs text-indigo-400 font-medium">{(mod as any).subtitle}</p>}
                  <p className="text-xs text-slate-400">{mod.duration}</p>
                </div>
              </div>
              <span className="text-slate-400 text-lg">{openModule === mod.id ? '−' : '+'}</span>
            </button>
            {openModule === mod.id && (
              <div className="border-t border-slate-100 px-4 pb-4 space-y-3 pt-3">
                {renderSections(mod)}
                {renderWizardSteps(mod)}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // ── Ministry + selected model: show model detail only ───────────────────────
  if (userType === 'משרד' && yahalomModel) {
    const mod = modelModules.find(m => m.id === yahalomModel);
    if (!mod) return null;
    return (
      <div className="space-y-5" dir="rtl">
        {/* What is */}
        <div className="info-box">
          <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
          <p className="text-slate-700 leading-relaxed">{yahalomOverview.whatIs}</p>
        </div>

        {/* Important note */}
        <div className="troubleshoot-box">
          <h3 className="font-black text-red-700 mb-2 text-base">חשוב לדעת</h3>
          <p className="text-red-800 text-sm">{yahalomOverview.importantNote}</p>
        </div>

        <div className="space-y-2">
          {renderSections(mod)}
        </div>
        {renderWizardSteps(mod)}
      </div>
    );
  }

  // ── render (supplier view) ────────────────────────────────────────────────

  return (
    <div className="space-y-6" dir="rtl">

      {/* What is */}
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{yahalomOverview.whatIs}</p>
      </div>

      {/* Important note */}
      <div className="troubleshoot-box">
        <h3 className="font-black text-red-700 mb-2 text-base">חשוב לדעת</h3>
        <p className="text-red-800 text-sm">{yahalomOverview.importantNote}</p>
      </div>

      {/* Intro modules (מבוא ליהלום וכד') */}
      {introModules.length > 0 && (
        <div>{renderAccordionGroup(introModules, '#6366f1', '#4f46e5')}</div>
      )}

      {/* Who uses */}
      <div>
        <h3 className="font-black text-slate-800 mb-3 text-lg">מי משתמש במערכת?</h3>
        <div className="flex flex-col divide-y divide-slate-100">
          {yahalomOverview.users.map((u) => (
            <div key={u.role} className="flex items-baseline gap-3 py-2.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-1"></span>
              <span className="font-semibold text-slate-800 text-sm">{u.role}</span>
              <span className="text-sm text-slate-500">— {u.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3 מודלי הרכש — handled by outer YahalomModelSelector for ministry */}
      {userType === 'משרד' && false && (
        <div>
          <h3 className="font-black text-slate-800 mb-1 text-lg">3 מודלי הרכש ביהלום</h3>
          <p className="text-sm text-slate-400 mb-4">לחצו על מודל לפתיחת פרטים ושלבי העבודה</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {modelModules.map((mod) => {
              const badge  = limitBadges[mod.id];
              const colors = modelColors[mod.id] ?? modelColors.tiva;
              const isSelected = selectedModel === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => {
                    setSelectedModel(isSelected ? null : mod.id);
                    setOpenSection(null);
                    setActiveStep(null);
                  }}
                  className={`text-right rounded-2xl border-2 p-4 transition-all ${
                    isSelected
                      ? `${colors.ring} ${colors.bg} shadow-md`
                      : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-2.5 mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-sm"
                      style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
                    >
                      {MODEL_IDS.indexOf(mod.id) + 1}
                    </div>
                    <div>
                      <p className="font-black text-slate-800 text-sm leading-tight">{mod.title}</p>
                      {(mod as any).subtitle && (
                        <p className="text-[11px] text-slate-500 mt-0.5">{(mod as any).subtitle}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    {badge && (
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${isSelected ? colors.badge : 'bg-slate-100 text-slate-500'}`}>
                        {badge}
                      </span>
                    )}
                    <span className={`text-base transition-colors ${isSelected ? 'text-indigo-500' : 'text-slate-300'}`}>
                      {isSelected ? '−' : '←'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* פרטי המודל הנבחר */}
          {selectedModel && (() => {
            const modelId = selectedModel as string;
            const mod     = modelModules.find(m => m.id === modelId);
            if (!mod) return null;
            const colors  = modelColors[modelId] ?? modelColors.tiva;
            return (
              <div className={`mt-3 rounded-2xl border-2 ${colors.ring} ${colors.bg} p-5 space-y-3`}>
                <div className="flex items-center gap-2 pb-2 border-b border-white/60">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-sm flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
                  >
                    {MODEL_IDS.indexOf(modelId) + 1}
                  </div>
                  <div>
                    <p className="font-black text-slate-800">{mod!.title}</p>
                    {(mod as any).subtitle && <p className="text-xs text-slate-500">{(mod as any).subtitle}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  {renderSections(mod!)}
                </div>
                {renderWizardSteps(mod!)}
              </div>
            );
          })()}
        </div>
      )}

      {/* ── ניהול ההליך — shown in the ministry early-return above, not here */}

      {/* ── מודולי ספקים */}
      {userType === 'ספק' && supplierModules.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-3 text-lg">מודולי למידה לספקים</h3>
          {renderAccordionGroup(supplierModules, '#34d399', '#059669')}
        </div>
      )}

      {/* ── כלי עזר */}
      {toolModules.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-3 text-lg">כלי עזר</h3>
          {renderAccordionGroup(toolModules, '#94a3b8', '#64748b')}
        </div>
      )}

      {/* Purposes */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מה אפשר לעשות במערכת?</h3>
        <ul className="space-y-2 text-slate-600">
          {yahalomOverview.purposes.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* What NOT to do */}
      <div className="troubleshoot-box">
        <h3 className="font-black text-red-700 mb-3 text-base">מה המערכת לא עושה</h3>
        <ul className="space-y-1">
          {yahalomOverview.whatNotToDo.map((item, i) => (
            <li key={i} className="text-red-800 text-sm flex items-start gap-2">
              <span className="mt-0.5 flex-shrink-0">✗</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tips */}
      <button
        onClick={() => setShowTips(true)}
        className="w-full flex gap-4 items-start bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:border-amber-200 hover:shadow-md transition-all text-right group"
      >
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-lg flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
          💡
        </div>
        <div className="flex-1">
          <p className="font-bold text-slate-800 text-sm mb-0.5">טיפים לעבודה יעילה</p>
          <p className="text-slate-500 text-xs leading-relaxed">המלצות לעבודה נכונה ויעילה במערכת</p>
        </div>
        <span className="text-slate-300 group-hover:text-amber-400 transition-colors text-sm mt-1 flex-shrink-0">←</span>
      </button>
    </div>
  );
}

// ── Yahalom Faults tab ────────────────────────────────────────────────────────
function YahalomFaultsTab({ userType, yahalomModel = null }: { userType: 'משרד' | 'ספק'; yahalomModel?: string | null }) {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const relevantFaults = yahalomFaults.filter((f) => {
    if (f.audience !== 'both' && f.audience !== userType) return false;
    if (yahalomModel) {
      const mods = (f as any).models as string[] | undefined;
      if (mods && !mods.includes(yahalomModel)) return false;
    }
    return true;
  });

  const filtered =
    query.trim() === ''
      ? relevantFaults
      : relevantFaults.filter(
          (f) =>
            f.title.includes(query) ||
            f.category.includes(query) ||
            f.keywords.some((k) => k.includes(query))
        );

  return (
    <div className="space-y-4" dir="rtl">
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpenId(null); }}
          placeholder="חפש תקלה, נושא, מילת מפתח..."
          dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm"
        />
      </div>

      {query.trim() !== '' && (
        <p className="text-xs text-slate-500">{filtered.length} תוצאות עבור &quot;{query}&quot;</p>
      )}

      {filtered.length === 0 ? (
        <p className="text-center text-slate-400 py-12">לא נמצאו תוצאות</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((fault) => (
            <div key={fault.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenId(openId === fault.id ? null : fault.id)}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition"
              >
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">
                    {fault.category}
                  </span>
                  <h3 className="font-bold text-slate-800">{fault.title}</h3>
                </div>
                <span className="text-slate-400 text-lg mt-1 flex-shrink-0">
                  {openId === fault.id ? '−' : '+'}
                </span>
              </button>
              {openId === fault.id && (
                <div className="border-t border-slate-100 px-5 py-4 fault-card-body">
                  <p className="text-sm font-bold text-slate-600 mb-3">שלבי טיפול:</p>
                  <ol className="modern-list text-slate-600">
                    {fault.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Yahalom Login tab ─────────────────────────────────────────────────────────
function YahalomLoginTab() {
  return (
    <div className="space-y-8" dir="rtl">
      {/* Who can login */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">מי יכול להיכנס למערכת?</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tr-xl">סוג משתמש</th>
                <th className="text-right px-4 py-3 font-bold text-indigo-800 rounded-tl-xl">דרישת גישה</th>
              </tr>
            </thead>
            <tbody>
              {yahalomLoginAccessTypes.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="px-4 py-3 font-semibold text-slate-800 border-b border-slate-100">{row.type}</td>
                  <td className="px-4 py-3 text-slate-600 border-b border-slate-100">{row.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Step by step */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">כניסה ראשונה — שלב אחר שלב</h3>
        <ol className="modern-list text-slate-600">
          {yahalomLoginSteps.map((step, i) => (
            <li key={i}>
              <span className="font-bold text-slate-800">{step.title}</span>
              <br />
              <span>{step.body}</span>
              {step.note && (
                <span className="block mt-1 text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-1.5 mt-2">
                  {step.note}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Common login issues */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">בעיות כניסה נפוצות</h3>
        <div className="space-y-2">
          {yahalomLoginIssues.map((issue, i) => (
            <div key={i} className="troubleshoot-box flex gap-4 items-start">
              <div className="flex-1">
                <p className="font-bold text-red-800 text-sm">{issue.symptom}</p>
                <p className="text-slate-700 text-sm mt-1">{issue.fix}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support contact */}
      <div>
        <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי קשר ותמיכה</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">טלפון</p>
            <p className="text-sm text-slate-700 font-bold">02-6664801</p>
            <p className="text-xs text-slate-400 mt-1">א&apos;-ה&apos; 08:00–17:00</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">אימייל</p>
            <p className="text-sm text-slate-600">supportgov@digital.gov.il</p>
            <p className="text-xs text-slate-400 mt-1">מענה תוך 24 שעות</p>
          </div>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">מנהל הרכש</p>
            <p className="text-sm text-slate-600">mr.gov.il</p>
            <p className="text-xs text-slate-400 mt-1">פורטל ספקים ומשרדים</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Mirav tabs (loads from static KB) ─────────────────────────────────────────
// ── Tichur tabs ───────────────────────────────────────────────────────────────
function TichurOverviewTab({ userType }: { userType: 'משרד' | 'ספק' }) {
  const [bg, setBg] = useState<any>(null);
  const [ministryModules, setMinistryModules] = useState<any[]>([]);
  const [supplierModules, setSupplierModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => {
    fetch('/kb/tichur.json').then(r => r.json()).then(d => {
      setBg(d.system?.systemBackground);
      setMinistryModules((d.modules ?? []).filter((m: any) => m.category?.id === 'ministry-flow'));
      setSupplierModules((d.modules ?? []).filter((m: any) => m.category?.id === 'supplier-flow'));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="flex justify-center py-16"><span className="text-slate-400">טוען...</span></div>;
  if (!bg) return <div className="text-center text-slate-400 py-12">לא ניתן לטעון את המידע</div>;
  const modules = userType === 'משרד' ? ministryModules : supplierModules;
  const stepsTitle = userType === 'משרד' ? 'שלבי הכנת תיחור' : 'שלבי הגשת הצעה';
  return (
    <div className="space-y-6" dir="rtl">
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{bg.whatIs}</p>
      </div>
      {bg.purpose?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">מטרות המערכת</h3>
          <ol className="modern-list text-slate-600">{bg.purpose.map((p: string, i: number) => <li key={i}>{p}</li>)}</ol>
        </div>
      )}
      {modules.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">{stepsTitle}</h3>
          <div className="space-y-3">
            {modules.map((m: any, idx: number) => {
              const isOpen = openId === m.id;
              return (
                <div key={m.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  {/* Clickable header */}
                  <button
                    onClick={() => setOpenId(isOpen ? null : m.id)}
                    className="w-full flex items-center gap-3 px-5 py-4 text-right hover:bg-slate-50 transition"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-white font-black text-base flex-shrink-0 shadow-md">
                      {idx + 1}
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-xs text-slate-400 font-semibold">שלב {idx + 1} מתוך {modules.length}</p>
                      <h4 className="font-black text-slate-800 text-base">{m.kbTitle}</h4>
                      {!isOpen && m.concept && (
                        <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{m.concept}</p>
                      )}
                    </div>
                    <span className="text-slate-400 text-lg flex-shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  {/* Expanded content */}
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-4 space-y-3">
                      {m.concept && (
                        <p className="text-sm text-slate-600 leading-relaxed">{m.concept}</p>
                      )}
                      {m.images?.length > 0 && (
                        <div className="space-y-2">
                          {m.images.map((src: string, i: number) => (
                            <a key={i} href={src} target="_blank" rel="noopener noreferrer" className="block">
                              <img src={src} alt={`צילום מסך ${i + 1}`}
                                className="w-full rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-zoom-in" />
                            </a>
                          ))}
                        </div>
                      )}
                      {m.steps?.length > 0 && (
                        <ul className="space-y-2 pt-1">
                          {m.steps.map((s: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {m.dont?.length > 0 && (
                        <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                          <span className="text-red-500 font-bold text-sm flex-shrink-0">שים לב</span>
                          <ul className="space-y-1">
                            {m.dont.map((d: string, i: number) => (
                              <li key={i} className="text-red-800 text-xs leading-relaxed">{d}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      {bg.whatNotToDo?.length > 0 && (
        <div className="troubleshoot-box">
          <h3 className="font-black text-red-700 mb-2 text-base">מה לא לעשות</h3>
          <ul className="space-y-1">{bg.whatNotToDo.map((item: string, i: number) => <li key={i} className="text-red-800 text-sm">✗ {item}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

function TichurFaultsTab({ userType }: { userType: 'משרד' | 'ספק' }) {
  const [modules, setModules] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/tichur.json').then(r => r.json()).then(d => setModules(d.modules ?? [])).catch(console.error).finally(() => setLoading(false));
  }, []);
  const supplierCategories = ['supplier-flow', 'technical', 'access'];
  const ministryCategories = ['ministry-flow', 'technical', 'access'];
  const allowedCategories = userType === 'ספק' ? supplierCategories : ministryCategories;
  const relevantModules = modules.filter(m => allowedCategories.includes(m.category?.id));
  const filtered = query.trim() === '' ? relevantModules : relevantModules.filter(m =>
    [m.kbTitle, m.concept, ...(m.keywords ?? [])].join(' ').includes(query)
  );
  return (
    <div className="space-y-4" dir="rtl">
      <div className="relative">
        <input value={query} onChange={e => { setQuery(e.target.value); setOpenId(null); }} placeholder="חפש תקלה, נושא, מילת מפתח..." dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm" />
      </div>
      {loading ? <div className="text-center py-8 text-slate-400">טוען...</div> : (
        <div className="space-y-3">
          {filtered.map((m: any) => (
            <div key={m.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button onClick={() => setOpenId(openId === m.id ? null : m.id)}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition">
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">{m.category?.label}</span>
                  <h3 className="font-bold text-slate-800">{m.kbTitle}</h3>
                  <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{m.concept}</p>
                </div>
                <span className="text-slate-400 text-lg mt-1">{openId === m.id ? '−' : '+'}</span>
              </button>
              {openId === m.id && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <p className="text-sm font-bold text-slate-600 mb-3">שלבי טיפול:</p>
                  <ol className="modern-list text-slate-600">{m.steps?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ol>
                  {m.dont?.length > 0 && (
                    <div className="mt-3 troubleshoot-box">
                      <p className="font-bold text-red-700 mb-1 text-sm">מה לא לעשות:</p>
                      <ul>{m.dont.map((d: string, i: number) => <li key={i} className="text-red-800 text-sm">✗ {d}</li>)}</ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TichurLoginTab({ userType }: { userType: 'משרד' | 'ספק' }) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/tichur.json').then(r => r.json()).then(d => setData(d.system?.systemBackground)).catch(console.error).finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="flex justify-center py-16"><span className="text-slate-400">טוען...</span></div>;
  if (!data) return <div className="text-center text-slate-400 py-12">לא ניתן לטעון את המידע</div>;
  const steps = userType === 'משרד' ? data.whatToDo : data.supplierWhatToDo;
  const title = userType === 'משרד' ? 'כניסה למערכת — כרטיס חכם' : 'רישום וכניסה למערכת — ספק';
  const url = userType === 'משרד' ? 'https://gbid.mr.gov.il' : 'https://bid.mr.gov.il';
  return (
    <div className="space-y-6" dir="rtl">
      <div className="info-box">
        <p className="text-xs font-bold text-indigo-500 mb-1">כתובת המערכת</p>
        <p className="font-bold text-indigo-900 text-lg">{url}</p>
        <p className="text-xs text-slate-400 mt-1">פתחו בדפדפן Chrome בלבד</p>
      </div>
      {steps?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">{title}</h3>
          <ol className="modern-list text-slate-600">{steps.map((item: string, i: number) => <li key={i}>{item}</li>)}</ol>
        </div>
      )}
      {data.supportRouting?.technicalSupport && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי תמיכה</h3>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">{data.supportRouting.technicalSupport.whatFor}</p>
            <p className="text-sm text-slate-600">{data.supportRouting.technicalSupport.email}</p>
            <p className="text-xs text-slate-400 mt-1">{data.supportRouting.technicalSupport.hours}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function MiravOverviewTab({ userType }: { userType: 'משרד' | 'ספק' }) {
  const [bg, setBg] = useState<any>(null);
  const [ministryModules, setMinistryModules] = useState<any[]>([]);
  const [supplierModules, setSupplierModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => {
    fetch('/kb/mirav.json').then(r => r.json()).then(d => {
      setBg(d.system?.systemBackground);
      setMinistryModules((d.modules ?? []).filter((m: any) => m.category?.id === 'ministry-flow'));
      setSupplierModules((d.modules ?? []).filter((m: any) => m.category?.id === 'supplier-flow'));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="flex justify-center py-16"><span className="text-slate-400">טוען...</span></div>;
  if (!bg) return <div className="text-center text-slate-400 py-12">לא ניתן לטעון את המידע</div>;
  const modules = userType === 'משרד' ? ministryModules : supplierModules;
  const stepsTitle = userType === 'משרד' ? 'שלבי הכנת תיחור' : 'שלבי הגשת הצעה';
  return (
    <div className="space-y-6" dir="rtl">
      <div className="info-box">
        <h3 className="font-black text-indigo-900 mb-2 text-base">מה המערכת עושה?</h3>
        <p className="text-slate-700 leading-relaxed">{bg.whatIs}</p>
      </div>
      {bg.purpose?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">מטרות המערכת</h3>
          <ol className="modern-list text-slate-600">{bg.purpose.map((p: string, i: number) => <li key={i}>{p}</li>)}</ol>
        </div>
      )}
      {modules.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">{stepsTitle}</h3>
          <div className="space-y-3">
            {modules.map((m: any, idx: number) => {
              const isOpen = openId === m.id;
              return (
                <div key={m.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <button
                    onClick={() => setOpenId(isOpen ? null : m.id)}
                    className="w-full flex items-center gap-3 px-5 py-4 text-right hover:bg-slate-50 transition"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-white font-black text-base flex-shrink-0 shadow-md">
                      {idx + 1}
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-xs text-slate-400 font-semibold">שלב {idx + 1} מתוך {modules.length}</p>
                      <h4 className="font-black text-slate-800 text-base">{m.kbTitle}</h4>
                      {!isOpen && m.concept && (
                        <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{m.concept}</p>
                      )}
                    </div>
                    <span className="text-slate-400 text-lg flex-shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-4 space-y-3">
                      {m.concept && (
                        <p className="text-sm text-slate-600 leading-relaxed">{m.concept}</p>
                      )}
                      {m.images?.length > 0 && (
                        <div className="space-y-2">
                          {m.images.map((src: string, i: number) => (
                            <a key={i} href={src} target="_blank" rel="noopener noreferrer" className="block">
                              <img src={src} alt={`צילום מסך ${i + 1}`}
                                className="w-full rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-zoom-in" />
                            </a>
                          ))}
                        </div>
                      )}
                      {m.steps?.length > 0 && (
                        <ul className="space-y-2 pt-1">
                          {m.steps.map((s: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {m.dont?.length > 0 && (
                        <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                          <span className="text-red-500 font-bold text-sm flex-shrink-0">שים לב</span>
                          <ul className="space-y-1">
                            {m.dont.map((d: string, i: number) => (
                              <li key={i} className="text-red-800 text-xs leading-relaxed">{d}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      {bg.whatNotToDo?.length > 0 && (
        <div className="troubleshoot-box">
          <h3 className="font-black text-red-700 mb-2 text-base">מה לא לעשות</h3>
          <ul className="space-y-1">{bg.whatNotToDo.map((item: string, i: number) => <li key={i} className="text-red-800 text-sm">✗ {item}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

function MiravFaultsTab({ userType }: { userType: 'משרד' | 'ספק' }) {
  const [faults, setFaults] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/mirav.json').then(r => r.json()).then(d => setFaults(d.faults ?? [])).catch(console.error).finally(() => setLoading(false));
  }, []);
  const relevant = faults.filter(f => !f.forUserType || f.forUserType.includes(userType));
  const filtered = query.trim() === '' ? relevant : relevant.filter(f =>
    [f.title, f.category, ...(f.keywords ?? [])].join(' ').includes(query)
  );
  return (
    <div className="space-y-4" dir="rtl">
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input value={query} onChange={e => { setQuery(e.target.value); setOpenId(null); }} placeholder="חפש תקלה, נושא, מילת מפתח..." dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm" />
      </div>
      {query.trim() !== '' && (
        <p className="text-xs text-slate-500">{filtered.length} תוצאות עבור &quot;{query}&quot;</p>
      )}
      {loading ? <div className="text-center py-8 text-slate-400">טוען...</div> : filtered.length === 0 ? (
        <p className="text-center text-slate-400 py-12">לא נמצאו תוצאות</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((f: any) => (
            <div key={f.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button onClick={() => setOpenId(openId === f.id ? null : f.id)}
                className="w-full flex items-start justify-between gap-3 px-5 py-4 text-right hover:bg-slate-50 transition">
                <div className="flex-1">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5 mb-1 inline-block">{f.category}</span>
                  <h3 className="font-bold text-slate-800">{f.title}</h3>
                </div>
                <span className="text-slate-400 text-lg mt-1 flex-shrink-0">{openId === f.id ? '−' : '+'}</span>
              </button>
              {openId === f.id && (
                <div className="border-t border-slate-100 px-5 py-4 fault-card-body">
                  <p className="text-sm font-bold text-slate-600 mb-3">שלבי טיפול:</p>
                  <ol className="modern-list text-slate-600">{f.steps?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ol>
                  {f.dont?.length > 0 && (
                    <div className="mt-3 troubleshoot-box">
                      <p className="font-bold text-red-700 mb-1 text-sm">שים לב:</p>
                      <ul>{f.dont.map((d: string, i: number) => <li key={i} className="text-red-800 text-sm">✗ {d}</li>)}</ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MiravGlossaryTab() {
  const [terms, setTerms] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/mirav.json').then(r => r.json()).then(d => setTerms(d.glossary ?? [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  const CATEGORY_ORDER = ['סוגי תיחור', 'מבנה תיחור', 'כלכלה ומחיר', 'ניהול זמנים', 'מסכים', 'ספקים', 'תקשורת', 'הרשאות', 'דוחות', 'תמיכה', 'כללי'];
  const filtered = query.trim() === '' ? terms : terms.filter(t =>
    [t.term, t.definition, t.category].join(' ').includes(query)
  );
  const byCategory = CATEGORY_ORDER.reduce<Record<string, any[]>>((acc, cat) => {
    const items = filtered.filter(t => t.category === cat);
    if (items.length) acc[cat] = items;
    return acc;
  }, {});

  return (
    <div className="space-y-4" dir="rtl">
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input value={query} onChange={e => { setQuery(e.target.value); setOpenId(null); }} placeholder="חפש מונח..." dir="rtl"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-sm focus:outline-none focus:border-indigo-400 focus:bg-white transition shadow-sm" />
      </div>
      {query.trim() !== '' && (
        <p className="text-xs text-slate-500">{filtered.length} תוצאות עבור &quot;{query}&quot;</p>
      )}
      {loading ? <div className="text-center py-8 text-slate-400">טוען...</div> : filtered.length === 0 ? (
        <p className="text-center text-slate-400 py-12">לא נמצאו תוצאות</p>
      ) : (
        <div className="space-y-6">
          {Object.entries(byCategory).map(([cat, items]) => (
            <div key={cat}>
              <h3 className="font-black text-slate-700 text-sm mb-2 border-b border-slate-100 pb-1">{cat}</h3>
              <div className="space-y-2">
                {items.map((t: any) => (
                  <div key={t.id} className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm">
                    <button onClick={() => setOpenId(openId === t.id ? null : t.id)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-right hover:bg-slate-50 transition">
                      <span className="font-bold text-slate-800 text-sm">{t.term}</span>
                      <span className="text-slate-400 text-base flex-shrink-0">{openId === t.id ? '−' : '+'}</span>
                    </button>
                    {openId === t.id && (
                      <div className="border-t border-slate-100 px-4 py-3 space-y-2">
                        <p className="text-sm text-slate-700 leading-relaxed">{t.definition}</p>
                        {t.context && (
                          <p className="text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-1.5">{t.context}</p>
                        )}
                        {t.notes && (
                          <p className="text-xs text-slate-500 leading-relaxed">{t.notes}</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MiravLoginTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/kb/mirav.json').then(r => r.json()).then(d => setData(d.system?.systemBackground)).catch(console.error).finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="flex justify-center py-16"><span className="text-slate-400">טוען...</span></div>;
  if (!data) return <div className="text-center text-slate-400 py-12">לא ניתן לטעון את המידע</div>;
  return (
    <div className="space-y-6" dir="rtl">
      {data.whatToDo?.length > 0 && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">שלבי כניסה למערכת</h3>
          <ol className="modern-list text-slate-600">{data.whatToDo.map((item: string, i: number) => <li key={i}>{item}</li>)}</ol>
        </div>
      )}
      {data.supportRouting?.technicalSupport && (
        <div>
          <h3 className="font-black text-slate-800 mb-4 text-lg">פרטי תמיכה</h3>
          <div className="info-box">
            <p className="font-bold text-indigo-800 mb-1">{data.supportRouting.technicalSupport.whatFor}</p>
            <p className="text-sm text-slate-600">{data.supportRouting.technicalSupport.email}</p>
            <p className="text-sm font-bold text-slate-700">📞 {data.supportRouting.technicalSupport.phone}</p>
            <p className="text-xs text-slate-400 mt-1">{data.supportRouting.technicalSupport.hours}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Yahalom Model Selector ────────────────────────────────────────────────────
const YAHALOM_MODELS_LIST = [
  {
    id: 'tiva',
    num: 1,
    title: 'תיבה דיגיטלית',
    subtitle: 'מכרזים פומביים',
    badge: 'ללא הגבלת סכום',
    from: '#3b82f6', to: '#1d4ed8',
    badgeBg: 'rgba(59,130,246,0.12)', badgeColor: '#1d4ed8',
    glow: 'rgba(59,130,246,0.2)',
  },
  {
    id: 'memucan',
    num: 2,
    title: 'מכרז ממוכן מהיר',
    subtitle: 'מכרזים בין זכיינים',
    badge: 'עד 400,000 ₪',
    from: '#8b5cf6', to: '#6d28d9',
    badgeBg: 'rgba(139,92,246,0.12)', badgeColor: '#6d28d9',
    glow: 'rgba(139,92,246,0.2)',
  },
  {
    id: 'mekotzar',
    num: 3,
    title: 'הליך מקוצר',
    subtitle: 'רכש מהיר',
    badge: 'עד 100,000 ₪',
    from: '#06b6d4', to: '#0891b2',
    badgeBg: 'rgba(6,182,212,0.12)', badgeColor: '#0891b2',
    glow: 'rgba(6,182,212,0.2)',
  },
];

function YahalomModelSelector({ onSelect }: { onSelect: (model: string) => void }) {
  return (
    <div
      className="flex-grow"
      dir="rtl"
      style={{ background: 'linear-gradient(160deg, #f8faff 0%, #eef2ff 100%)' }}
    >
      <div className="p-10">
        <div className="text-center mb-10">
          <h3 className="font-black text-slate-800 text-2xl mb-2">בחרו את מודל הרכש</h3>
          <p className="text-slate-400 text-sm">כל מודל מיועד להליך רכש שונה — בחרו לפי ההקשר</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {YAHALOM_MODELS_LIST.map((m) => (
            <button
              key={m.id}
              onClick={() => onSelect(m.id)}
              className="group text-right rounded-2xl bg-white overflow-hidden transition-all duration-200"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '2px solid transparent' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = m.from;
                e.currentTarget.style.boxShadow = `0 8px 32px ${m.glow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)';
              }}
            >
              {/* Colored top strip */}
              <div style={{ background: `linear-gradient(90deg, ${m.from}, ${m.to})`, height: 5 }} />
              <div className="p-6">
                {/* Number badge — modern-list style */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-base mb-5 flex-shrink-0 transition-transform duration-300 group-hover:[transform:rotate(0deg)_scale(1.1)]"
                  style={{
                    background: `linear-gradient(135deg, ${m.from}, ${m.to})`,
                    boxShadow: `0 4px 10px ${m.glow}`,
                    transform: 'rotate(-6deg)',
                  }}
                >
                  {m.num}
                </div>
                <p className="font-black text-slate-800 text-base mb-1">{m.title}</p>
                <p className="text-slate-400 text-xs mb-3 leading-relaxed">{m.subtitle}</p>
                <span
                  className="inline-block text-xs font-bold px-3 py-1 rounded-full"
                  style={{ background: m.badgeBg, color: m.badgeColor }}
                >
                  {m.badge}
                </span>
                <div className="mt-4 flex items-center gap-1 text-xs text-slate-300 group-hover:text-slate-500 transition-colors">
                  <span>לפרטים ושלבי עבודה</span>
                  <span>←</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const YAHALOM_MODEL_TITLES: Record<string, string> = {
  tiva:     'תיבה דיגיטלית',
  memucan:  'מכרז ממוכן מהיר',
  mekotzar: 'הליך מקוצר',
};

// ── Main component ────────────────────────────────────────────────────────────
const YAHALOM_MODEL_IDS = ['tiva', 'memucan', 'mekotzar'];

export default function ContentViewer({ system, userType, onBack, initialTab = 'overview', initialModuleId, initialStepNumber, initialSectionIndex }: Props) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [yahalomModel, setYahalomModel] = useState<string | null>(
    initialModuleId && YAHALOM_MODEL_IDS.includes(initialModuleId) ? initialModuleId : null
  );
  const isYotam = system.id === 'yotam';
  const isYahalom = system.id === 'yahalom';
  const isMirav = system.id === 'mirav';
  const isTichur = system.id === 'tichur';

  // Ministry + yahalom + no model selected → show model selector instead of tabs
  const showYahalomSelector = isYahalom && userType === 'משרד' && yahalomModel === null && !initialModuleId;

  const handleBack = yahalomModel ? () => setYahalomModel(null) : onBack;
  const backLabel  = yahalomModel ? 'חזרה לבחירת מודל' : 'חזרה לבחירת מערכת';

  return (
    <div className="max-w-5xl mx-auto fade-in-up w-full" dir="rtl">
      {/* Back */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handleBack}
          className="group flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white text-sm font-bold px-4 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all backdrop-blur-sm"
        >
          <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
          {backLabel}
        </button>
      </div>

      <div className="glass-panel rounded-[2rem] overflow-hidden flex flex-col" style={{ minHeight: 600 }}>
        {/* Hero header */}
        <div className={`p-6 relative overflow-hidden bg-gradient-to-br ${system.gradient}`}>
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row gap-6 justify-between items-center">
            <div className="flex-1">
              <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-white/20 border border-white/20 backdrop-blur-md mb-3 inline-block text-white">
                {userType === 'משרד' ? 'מצב משרד' : 'מצב ספק'}
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-1">{system.name}</h2>
              <p className="text-white/80 text-sm">{system.description}</p>
            </div>
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${system.from}, ${system.to})` }}
            >
              <system.Icon size={30} color="white" strokeWidth={1.75} />
            </div>
          </div>
        </div>

        {/* יהלום — model selector (משרד בלבד, לפני בחירת מודל) */}
        {showYahalomSelector ? (
          <YahalomModelSelector onSelect={setYahalomModel} />
        ) : (
          <>
            {/* Breadcrumb — model selected */}
            {isYahalom && yahalomModel && (
              <div className="bg-indigo-50 border-b border-indigo-100 px-6 py-2.5 flex items-center gap-2" dir="rtl">
                <span className="text-xs text-indigo-400 font-semibold">יהלום</span>
                <span className="text-slate-300 text-xs">›</span>
                <span className="text-xs text-slate-700 font-bold">{YAHALOM_MODEL_TITLES[yahalomModel] ?? yahalomModel}</span>
              </div>
            )}

            {/* Tabs */}
            <div className="bg-white border-b border-slate-100 sticky top-0 z-30 shadow-sm">
              <div className="flex overflow-x-auto px-4 py-2 gap-1">
                {(isMirav ? MIRAV_TAB_CONFIG : TAB_CONFIG).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`tab-btn flex items-center gap-2 px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all relative ${
                      tab === t.id
                        ? 'active'
                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg'
                    }`}
                  >
                    {t.icon}
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content area */}
            <div className="p-6 md:p-10 flex-grow overflow-y-auto bg-white">
              {isYotam ? (
                <>
                  {tab === 'overview' && <OverviewTab />}
                  {tab === 'faults' && <FaultsTab />}
                  {tab === 'login' && <LoginTab />}
                </>
              ) : isYahalom ? (
                <>
                  {tab === 'overview' && <YahalomOverviewTab userType={userType} yahalomModel={yahalomModel} initialModuleId={initialModuleId} initialStepNumber={initialStepNumber} initialSectionIndex={initialSectionIndex} />}
                  {tab === 'faults' && <YahalomFaultsTab userType={userType} yahalomModel={yahalomModel} />}
                  {tab === 'login' && <YahalomLoginTab />}
                </>
              ) : isMirav ? (
                <>
                  {tab === 'overview' && <MiravOverviewTab userType={userType} />}
                  {tab === 'faults' && <MiravFaultsTab userType={userType} />}
                  {tab === 'login' && <MiravLoginTab />}
                  {tab === 'glossary' && <MiravGlossaryTab />}
                </>
              ) : isTichur ? (
                <>
                  {tab === 'overview' && <TichurOverviewTab userType={userType} />}
                  {tab === 'faults' && <TichurFaultsTab userType={userType} />}
                  {tab === 'login' && <TichurLoginTab userType={userType} />}
                </>
              ) : (
                <PlaceholderContent systemName={system.name} />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
