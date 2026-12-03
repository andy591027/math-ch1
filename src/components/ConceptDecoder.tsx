import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Lightbulb,
  MessageCircleQuestion,
  Sparkles,
} from 'lucide-react';
import type { ConceptUnit, TutorContextPayload, VisualWidgetId } from '../types/curriculum';
import { MathBlock, MathText } from './math/MathText';
import { ConstructionVisualizer } from './visuals/ConstructionVisualizer';
import { AbsoluteValueLab } from './visuals/AbsoluteValueLab';
import { DoubleRadicalLab } from './visuals/DoubleRadicalLab';
import { AmGmVisualizer } from './visuals/AmGmVisualizer';
import { ExponentExplorer } from './visuals/ExponentExplorer';
import { HalfLifeLab } from './visuals/HalfLifeLab';
import { CommonLogLab } from './visuals/CommonLogLab';
import { ParabolaLab } from './visuals/ParabolaLab';
import { CubicInequalityLab } from './visuals/CubicInequalityLab';
import { LineHalfPlaneLab } from './visuals/LineHalfPlaneLab';

interface ConceptDecoderProps {
  concepts: ConceptUnit[];
  checkedTakeaways: Record<string, boolean>;
  onToggleTakeaway: (key: string) => void;
  onAskTutor: (ctx: TutorContextPayload, autoAction?: 'simpler' | 'next-hint' | 'traps') => void;
  onJumpToProblems: (conceptId: string) => void;
  focusedConceptId?: string | null;
}

function renderVisualWidget(id?: VisualWidgetId) {
  switch (id) {
    case 'construction':
      return <ConstructionVisualizer />;
    case 'absolute-value':
      return <AbsoluteValueLab />;
    case 'double-radical':
      return <DoubleRadicalLab />;
    case 'am-gm':
      return <AmGmVisualizer />;
    case 'exponent-explorer':
      return <ExponentExplorer />;
    case 'half-life-lab':
      return <HalfLifeLab />;
    case 'common-log-lab':
      return <CommonLogLab />;
    case 'parabola-lab':
      return <ParabolaLab />;
    case 'cubic-inequality-lab':
      return <CubicInequalityLab />;
    case 'line-halfplane-lab':
      return <LineHalfPlaneLab />;
    default:
      return null;
  }
}

const SECTION_LABELS: Record<string, string> = {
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

export const ConceptDecoder: React.FC<ConceptDecoderProps> = ({
  concepts,
  checkedTakeaways,
  onToggleTakeaway,
  onAskTutor,
  onJumpToProblems,
  focusedConceptId,
}) => {
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string>(focusedConceptId || concepts[0]?.id || '');
  const [openPrereqMap, setOpenPrereqMap] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setSectionFilter('all');
    if (focusedConceptId && concepts.some((c) => c.id === focusedConceptId)) {
      setExpandedId(focusedConceptId);
    } else {
      setExpandedId(concepts[0]?.id || '');
    }
  }, [concepts, focusedConceptId]);

  const sections = React.useMemo(
    () => Array.from(new Set(concepts.map((c) => c.section))),
    [concepts]
  );

  const filtered = concepts.filter((c) => sectionFilter === 'all' || c.section === sectionFilter);

  const togglePrereq = (id: string) => {
    setOpenPrereqMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {/* 標題與章節篩選列 */}
      <div className="notebook-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
              <BookOpen className="w-3.5 h-3.5" />
              模組一｜課本白話拆解區（先懂再算）
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1.5">
              {concepts.length} 大核心觀念：生活比喻 × 先修地基 × 紅綠燈條件
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              先看白話比喻抓直覺，再看公式每個符號代表什麼，最後勾選 3 句小結累積掌握度！
            </p>
          </div>

          {sections.length > 1 && (
            <div className="flex flex-wrap rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-bold">
              {[
                { key: 'all', label: `全部 (${concepts.length})` },
                ...sections.map((sec) => ({
                  key: sec,
                  label: `${SECTION_LABELS[sec] ?? sec} (${concepts.filter((c) => c.section === sec).length})`,
                })),
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSectionFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    sectionFilter === tab.key
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 觀念手風琴卡片清單 */}
      <div className="space-y-3">
        {filtered.map((concept) => {
          const isOpen = expandedId === concept.id;
          const doneCount = concept.keyTakeaways.filter(
            (_, idx) => checkedTakeaways[`${concept.id}-${idx}`]
          ).length;

          return (
            <section
              key={concept.id}
              id={concept.id}
              className={`notebook-card rounded-2xl overflow-hidden transition-all ${
                isOpen ? 'ring-2 ring-blue-500/30 border-blue-300' : 'hover:border-slate-300'
              }`}
            >
              {/* 卡片標頭 */}
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : concept.id)}
                className="w-full text-left px-4 sm:px-5 py-4 flex items-start sm:items-center justify-between gap-3 bg-white hover:bg-slate-50/70 transition"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`shrink-0 mt-0.5 px-2 py-0.5 rounded-md text-xs font-bold ${
                      concept.section === '1-1'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-indigo-100 text-indigo-800'
                    }`}
                  >
                    {concept.section} #{concept.order}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                        <MathText text={concept.title} />
                      </h3>
                      {concept.visualWidgetId && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                          <Sparkles className="w-3 h-3" />
                          含互動白板
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate">
                      <MathText text={concept.subtitle} />
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      doneCount === 3
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {doneCount}/3 已懂
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* 展開內容 */}
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
                  {/* 1. 生活比喻 */}
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4">
                    <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-1.5">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>
                        白話生活比喻：<MathText text={concept.metaphor.title} />
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <MathText text={concept.metaphor.story} />
                    </p>
                  </div>

                  {/* 2. 先修地基快速回顧（可折疊） */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70">
                    <button
                      type="button"
                      onClick={() => togglePrereq(concept.id)}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100/70 rounded-xl transition"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Compass className="w-4 h-4 text-slate-500" />
                        國中先修地基提醒（點擊{openPrereqMap[concept.id] ? '收合' : '展開快速複習'}）
                      </span>
                      {openPrereqMap[concept.id] ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                    {openPrereqMap[concept.id] && (
                      <div className="px-4 pb-3 pt-1 space-y-2 border-t border-slate-200/70">
                        {concept.prerequisites.map((pre, pIdx) => (
                          <div key={pIdx} className="text-xs sm:text-sm text-slate-700">
                            <span className="font-bold text-slate-900">• {pre.topic}：</span>
                            <MathText text={pre.recap} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 3. 公式拆解與紅綠燈使用條件 */}
                  <div className="space-y-3">
                    {concept.formulas.map((f, fIdx) => (
                      <div
                        key={fIdx}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
                      >
                        <div className="text-sm font-extrabold text-slate-900">
                          <MathText text={f.name} />
                        </div>
                        <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2">
                          <MathBlock latex={f.latex} />
                        </div>

                        {/* 符號翻譯 */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {f.symbols.map((sym, sIdx) => (
                            <div
                              key={sIdx}
                              className="text-xs sm:text-sm bg-slate-50/80 rounded-lg px-3 py-2 border border-slate-100"
                            >
                              <span className="font-bold text-blue-700 mr-1.5">
                                <MathText text={`$${sym.symbol}$`} />
                              </span>
                              <span className="text-slate-700">
                                ：<MathText text={sym.meaning} />
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* 紅綠燈條件 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                          <div className="rounded-lg bg-emerald-50/80 border border-emerald-200 p-3 text-emerald-950">
                            <div className="font-bold text-emerald-800 mb-1">🟢 什麼時候適用？</div>
                            <MathText text={f.whenToUse} />
                          </div>
                          <div className="rounded-lg bg-rose-50/80 border border-rose-200 p-3 text-rose-950">
                            <div className="font-bold text-rose-800 mb-1">🔴 什麼時候不能硬套？</div>
                            <MathText text={f.whenNotToUse} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 互動白板視覺化元件 */}
                  {concept.visualWidgetId && renderVisualWidget(concept.visualWidgetId)}

                  {/* 常見雷區提醒 */}
                  <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-rose-800 mb-1.5">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>基礎生容易踩雷的地方</span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-rose-950 list-disc pl-5">
                      {concept.commonTraps.map((trap, tIdx) => (
                        <li key={tIdx}>
                          <MathText text={trap} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 4. 重點小結卡與自我檢核 */}
                  <div className="rounded-xl bg-slate-900 text-slate-100 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                      3 句核心小結（點選勾選確認已掌握）
                    </div>
                    <div className="space-y-2">
                      {concept.keyTakeaways.map((item, kIdx) => {
                        const key = `${concept.id}-${kIdx}`;
                        const checked = !!checkedTakeaways[key];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => onToggleTakeaway(key)}
                            className={`w-full text-left flex items-start gap-2.5 p-2.5 rounded-lg border transition text-xs sm:text-sm ${
                              checked
                                ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-100'
                                : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-800'
                            }`}
                          >
                            {checked ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            )}
                            <span>
                              <MathText text={item} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 底部快捷求助與練題跳轉 */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onAskTutor(
                            {
                              kind: 'concept',
                              id: concept.id,
                              title: concept.title,
                              summaryText: `${concept.metaphor.story} 重點：${concept.keyTakeaways.join('；')}`,
                            },
                            'simpler'
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition"
                      >
                        <MessageCircleQuestion className="w-3.5 h-3.5" />
                        這段換成更白話（問家教）
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onAskTutor(
                            {
                              kind: 'concept',
                              id: concept.id,
                              title: concept.title,
                              summaryText: `${concept.metaphor.story}`,
                            },
                            'traps'
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
                      >
                        容易搞混哪裡？
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToProblems(concept.id)}
                      className="text-xs font-bold text-blue-700 hover:text-blue-900 underline underline-offset-4"
                    >
                      前往對應考題實戰 →
                    </button>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
