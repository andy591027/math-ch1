import React, { useState } from 'react';
import { AlertTriangle, PenTool, Sparkles } from 'lucide-react';
import type { MistakeItem } from '../types/curriculum';
import { MathText } from './math/MathText';

interface MistakesBoardProps {
  mistakes: MistakeItem[];
  onJumpToConcept: (conceptId: string) => void;
}

const MISTAKE_SECTION_LABELS: Record<string, string> = {
  '1-1': '1-1 數與數線',
  '1-2': '1-2 式的運算',
  '2-1': '2-1 指數',
  '2-2': '2-2 常用對數',
  '3-1': '3-1 多項式運算',
  '3-2': '3-2 簡單多項式函數',
  '3-3': '3-3 三次與不等式',
  '4-1': '4-1 直線方程式',
  '4-2': '4-2 直線應用',
};

export const MistakesBoard: React.FC<MistakesBoardProps> = ({ mistakes, onJumpToConcept }) => {
  const [filter, setFilter] = useState<string>('all');

  React.useEffect(() => {
    setFilter('all');
  }, [mistakes]);

  const sections = React.useMemo(
    () => Array.from(new Set(mistakes.map((m) => m.section))),
    [mistakes]
  );
  const hasHandwriting = React.useMemo(
    () => mistakes.some((m) => !!m.isFromRealHandwriting),
    [mistakes]
  );

  const list = mistakes.filter((m) => {
    if (filter === 'all') return true;
    if (filter === 'handwriting') return !!m.isFromRealHandwriting;
    return m.section === filter;
  });

  return (
    <div className="space-y-4">
      <div className="notebook-card rounded-2xl p-4 sm:p-5">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
          <AlertTriangle className="w-3.5 h-3.5" />
          高頻迷思掃除區
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1.5">
          基礎生 {mistakes.length} 大易錯雷區{hasHandwriting ? '（含課本真實手寫錯題解析）' : ''}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
          考前只要掃過這 {mistakes.length} 個地雷，就能避開本章節 80% 的粗心與觀念扣分！
        </p>

        {(sections.length > 1 || hasHandwriting) && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              { key: 'all', label: `全部雷區 (${mistakes.length})` },
              ...(sections.length > 1
                ? sections.map((sec) => ({
                    key: sec,
                    label: MISTAKE_SECTION_LABELS[sec] ?? sec,
                  }))
                : []),
              ...(hasHandwriting ? [{ key: 'handwriting', label: '✍️ 真實手寫筆記雷區' }] : []),
            ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                filter === tab.key
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {list.map((m) => (
          <div key={m.id} className="notebook-card rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-white text-xs font-mono font-bold">
                    {m.code}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-bold">
                    {m.section}
                  </span>
                </div>
                {m.isFromRealHandwriting && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                    <PenTool className="w-3 h-3" />
                    真實筆跡錯題
                  </span>
                )}
              </div>

              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                <MathText text={m.title} />
              </h3>

              <div className="rounded-lg bg-rose-50 border border-rose-200 p-2.5 text-xs sm:text-sm text-rose-900">
                <span className="font-bold">❌ 錯誤寫法：</span>
                <MathText text={m.wrongExample} />
              </div>

              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">🔍 為什麼會這樣錯？</span>
                <MathText text={m.whyWrong} />
              </div>

              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5 text-xs sm:text-sm text-emerald-950">
                <span className="font-bold text-emerald-800 inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  正確口訣：
                </span>
                <MathText text={m.correctRule} />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpToConcept(m.relatedId)}
              className="self-end text-xs font-bold text-blue-700 hover:underline"
            >
              回到對應觀念複習 →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
