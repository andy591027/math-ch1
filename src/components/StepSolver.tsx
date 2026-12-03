import React, { useState } from 'react';
import {
  AlertOctagon,
  Award,
  CheckCircle2,
  ChevronRight,
  Eye,
  HelpCircle,
  KeyRound,
  Layers,
  MessageCircleQuestion,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { ProblemItem, SectionId, TutorContextPayload } from '../types/curriculum';
import { MathText } from './math/MathText';
import { LongDivisionBlock } from './math/LongDivisionBlock';
import { ProblemDiagram } from './visuals/ProblemDiagram';
import { checkPracticeAnswer } from '../utils/answerCheck';

interface StepSolverProps {
  problems: ProblemItem[];
  solvedProblems: Record<string, boolean>;
  onMarkSolved: (problemId: string) => void;
  onAskTutor: (ctx: TutorContextPayload, autoAction?: 'simpler' | 'next-hint' | 'find-error' | 'traps') => void;
  onJumpToConcept: (conceptId: string) => void;
  filterByConceptId?: string | null;
  onClearConceptFilter?: () => void;
}

const PROBLEM_SECTION_LABELS: Record<string, string> = {
  '1-1': '1-1 數與數線',
  '1-2': '1-2 式的運算',
  activity: '學習活動',
  challenge: '自學攻頂',
  '2-1': '2-1 指數',
  '2-2': '2-2 常用對數',
  '3-1': '3-1 多項式運算',
  '3-2': '3-2 簡單多項式函數',
  '3-3': '3-3 三次與不等式',
  '4-1': '4-1 直線方程式',
  '4-2': '4-2 直線應用',
};

export const StepSolver: React.FC<StepSolverProps> = ({
  problems,
  solvedProblems,
  onMarkSolved,
  onAskTutor,
  onJumpToConcept,
  filterByConceptId,
  onClearConceptFilter,
}) => {
  const [sectionFilter, setSectionFilter] = useState<'all' | SectionId | 'errata'>('all');
  const [selectedId, setSelectedId] = useState<string>(problems[0]?.id ?? '');
  const [revealedStepsCount, setRevealedStepsCount] = useState<Record<string, number>>({});
  const [showKeywordsMap, setShowKeywordsMap] = useState<Record<string, boolean>>({});
  const [practiceInputs, setPracticeInputs] = useState<Record<string, string>>({});
  const [practiceStatus, setPracticeStatus] = useState<Record<string, 'idle' | 'correct' | 'wrong'>>({});
  const [hintLevel, setHintLevel] = useState<Record<string, number>>({});
  const [showPracticeFull, setShowPracticeFull] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setSectionFilter('all');
    setSelectedId(problems[0]?.id ?? '');
  }, [problems]);

  const sections = React.useMemo(
    () => Array.from(new Set(problems.map((p) => p.section))),
    [problems]
  );
  const hasErrata = React.useMemo(() => problems.some((p) => !!p.isErrataCorrected), [problems]);

  const filteredProblems = problems.filter((p) => {
    if (filterByConceptId && p.relatedConceptId !== filterByConceptId) return false;
    if (sectionFilter === 'all') return true;
    if (sectionFilter === 'errata') return !!p.isErrataCorrected;
    return p.section === sectionFilter;
  });

  const activeProblem =
    filteredProblems.find((p) => p.id === selectedId) || filteredProblems[0] || problems[0];

  const currentStepCount = revealedStepsCount[activeProblem.id] ?? 1;

  const handleRevealNext = (problem: ProblemItem) => {
    setRevealedStepsCount((prev) => ({
      ...prev,
      [problem.id]: Math.min(problem.steps.length, (prev[problem.id] ?? 1) + 1),
    }));
  };

  const handleRevealAll = (problem: ProblemItem) => {
    setRevealedStepsCount((prev) => ({
      ...prev,
      [problem.id]: problem.steps.length,
    }));
  };

  const handleCheckPractice = (problem: ProblemItem) => {
    const val = practiceInputs[problem.id] ?? '';
    if (!val.trim()) return;
    const isOk = checkPracticeAnswer(val, problem.practice.acceptableAnswers);
    setPracticeStatus((prev) => ({ ...prev, [problem.id]: isOk ? 'correct' : 'wrong' }));
    if (isOk) {
      onMarkSolved(problem.id);
    }
  };

  const handleNextHint = (problemId: string) => {
    setHintLevel((prev) => ({
      ...prev,
      [problemId]: Math.min(3, (prev[problemId] ?? 0) + 1),
    }));
  };

  return (
    <div className="space-y-4">
      {/* 標題與篩選 */}
      <div className="notebook-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
              <Layers className="w-3.5 h-3.5" />
              模組二｜考題明確解題區（不跳步詳解）
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1.5">
              {problems.length} 題代表性考題：審題線索 × 逐關卡推演 × 類題實戰
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              每一步左邊寫「為什麼這樣想」、右邊寫標準算式，卡關隨時點「這步看不懂，問家教」。
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {[
            { key: 'all' as const, label: `全部題目 (${problems.length})` },
            ...(sections.length > 1
              ? sections.map((sec) => ({
                  key: sec,
                  label: PROBLEM_SECTION_LABELS[sec] ?? sec,
                }))
              : []),
            ...(hasErrata ? [{ key: 'errata' as const, label: '✨ 原圖勘誤精選' }] : []),
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setSectionFilter(f.key);
                onClearConceptFilter?.();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                sectionFilter === f.key && !filterByConceptId
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
          {filterByConceptId && (
            <button
              type="button"
              onClick={onClearConceptFilter}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300"
            >
              已依觀念篩選 ✕（點此顯示全部）
            </button>
          )}
        </div>

        {/* 題目選題橫向膠囊列 */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1.5">
          {filteredProblems.map((p, idx) => {
            const isSelected = p.id === activeProblem.id;
            const isSolved = !!solvedProblems[p.id];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`shrink-0 text-left px-3 py-2 rounded-xl border transition min-w-[165px] max-w-[210px] ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] opacity-90 font-semibold">
                  <span>
                    #{idx + 1} · {p.tag}
                  </span>
                  {isSolved && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-200' : 'text-emerald-600'}`}
                    />
                  )}
                </div>
                <div className="text-xs font-bold mt-0.5 truncate">
                  <MathText text={p.title} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 當前選中題目詳解卡片 */}
      <article className="notebook-card rounded-2xl p-4 sm:p-6 space-y-5">
        {/* 題目標頭與原題題幹 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-100 text-indigo-800">
                {activeProblem.tag}
              </span>
              <span className="text-xs font-bold text-amber-600">
                {'★'.repeat(activeProblem.difficulty)}
                {'☆'.repeat(3 - activeProblem.difficulty)}
              </span>
              {activeProblem.isErrataCorrected && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  已核對課本原圖勘誤校正
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onJumpToConcept(activeProblem.relatedConceptId)}
              className="text-xs font-bold text-blue-700 hover:underline"
            >
              複習對應觀念 →
            </button>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
            <MathText text={activeProblem.title} />
          </h3>

          {activeProblem.errataNote && (
            <div className="mt-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
              <MathText text={activeProblem.errataNote} />
            </div>
          )}

          <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm sm:text-base text-slate-900 leading-relaxed font-medium">
            <MathText text={activeProblem.statement} />
            {activeProblem.svgDiagramType && <ProblemDiagram type={activeProblem.svgDiagramType} />}
          </div>
        </div>

        {/* 1. 審題破題線索（可偷看） */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-900">
              <KeyRound className="w-4 h-4 text-amber-600" />
              看到這題該聯想到什麼？（審題破題關鍵字）
            </div>
            <button
              type="button"
              onClick={() =>
                setShowKeywordsMap((prev) => ({
                  ...prev,
                  [activeProblem.id]: !prev[activeProblem.id],
                }))
              }
              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white border border-amber-300 text-amber-800 hover:bg-amber-100 transition"
            >
              {showKeywordsMap[activeProblem.id] ? '隱藏關鍵字' : '偷看破題線索'}
            </button>
          </div>
          {showKeywordsMap[activeProblem.id] && (
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeProblem.keywords.map((kw, i) => (
                <div key={i} className="rounded-lg bg-white border border-amber-200 p-2.5 text-xs sm:text-sm">
                  <span className="font-bold text-amber-800">🔑 {kw.text}</span>
                  <div className="text-slate-700 mt-0.5">
                    <MathText text={kw.meaning} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. 逐關卡防跳步詳解 */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
              逐關卡防跳步推演（已展開 {currentStepCount} / {activeProblem.steps.length} 步）
            </h4>
            <div className="flex items-center gap-2">
              {currentStepCount < activeProblem.steps.length && (
                <>
                  <button
                    type="button"
                    onClick={() => handleRevealNext(activeProblem)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition"
                  >
                    展開下一步
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRevealAll(activeProblem)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    全展開
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {activeProblem.steps.slice(0, currentStepCount).map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                    <span className="inline-block px-2 py-0.5 rounded bg-blue-600 text-white mr-2 text-xs">
                      Step {step.stepNumber}
                    </span>
                    <MathText text={step.title} />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onAskTutor(
                        {
                          kind: 'step',
                          id: activeProblem.id,
                          title: activeProblem.title,
                          stepNumber: step.stepNumber,
                          stepTitle: step.title,
                          summaryText: `題目：${activeProblem.statement}\n第${step.stepNumber}步理由：${step.why}`,
                        },
                        'simpler'
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition"
                  >
                    <MessageCircleQuestion className="w-3.5 h-3.5" />
                    這步看不懂，問家教
                  </button>
                </div>

                <div className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-3">
                  {/* 左側：思考原因 */}
                  <div className="lg:col-span-5 rounded-lg bg-amber-50/50 border border-amber-100 p-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <div className="font-bold text-amber-800 text-xs mb-1">
                      💭 為什麼這一步要這樣想？
                    </div>
                    <MathText text={step.why} />
                    {step.miniTip && (
                      <div className="mt-2 pt-2 border-t border-amber-200/70 text-xs text-amber-900">
                        💡 <MathText text={step.miniTip} />
                      </div>
                    )}
                  </div>

                  {/* 右側：嚴謹推演 */}
                  <div className="lg:col-span-7 rounded-lg bg-slate-50 border border-slate-200 p-3 text-sm text-slate-900 overflow-x-auto">
                    <div className="font-bold text-slate-500 text-xs mb-1">
                      ✍️ 標準推演過程
                    </div>
                    <MathText text={`$$${step.math}$$`} />
                    {step.verticalBlock && <LongDivisionBlock block={step.verticalBlock} />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 最終答案結語（全部展開才顯示） */}
          {currentStepCount >= activeProblem.steps.length && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-bold text-emerald-900">
              ✅ 完整答案：<MathText text={activeProblem.finalAnswer} />
            </div>
          )}
        </div>

        {/* 3. 基礎生雷區 */}
        <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-4">
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-rose-800 mb-1.5">
            <AlertOctagon className="w-4 h-4 shrink-0" />
            <span>這題的基礎生易錯雷區</span>
          </div>
          <ul className="space-y-1 text-xs sm:text-sm text-rose-950 list-disc pl-5">
            {activeProblem.pitfalls.map((pit, i) => (
              <li key={i}>
                <MathText text={pit} />
              </li>
            ))}
          </ul>
        </div>

        {/* 4. 類題互動實戰區 */}
        <div className="rounded-xl border-2 border-blue-200 bg-blue-50/30 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-blue-900">
              <Award className="w-4 h-4 text-blue-600" />
              自己算一次：同觀念微調類題檢核
            </div>
            <button
              type="button"
              onClick={() =>
                onAskTutor(
                  {
                    kind: 'problem',
                    id: activeProblem.id,
                    title: activeProblem.title,
                    summaryText: `類題：${activeProblem.practice.prompt}`,
                  },
                  'find-error'
                )
              }
              className="text-xs font-bold text-blue-700 hover:underline"
            >
              算不出來或算錯？貼算式給家教抓錯 →
            </button>
          </div>

          <p className="text-sm text-slate-800 font-medium leading-relaxed">
            <MathText text={activeProblem.practice.prompt} />
          </p>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={practiceInputs[activeProblem.id] ?? ''}
              onChange={(e) =>
                setPracticeInputs((prev) => ({ ...prev, [activeProblem.id]: e.target.value }))
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCheckPractice(activeProblem);
              }}
              placeholder={activeProblem.practice.placeholder}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => handleCheckPractice(activeProblem)}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition shrink-0"
            >
              檢查答案
            </button>
            <button
              type="button"
              onClick={() => handleNextHint(activeProblem.id)}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold hover:bg-slate-50 transition shrink-0"
            >
              <HelpCircle className="w-4 h-4 text-amber-500" />
              偷看提示 ({hintLevel[activeProblem.id] ?? 0}/3)
            </button>
          </div>

          {/* 批改回饋 */}
          {practiceStatus[activeProblem.id] === 'correct' && (
            <div className="rounded-lg bg-emerald-100 border border-emerald-300 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-900 flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                太棒了！完全答對！（標準答案：<MathText text={activeProblem.practice.answerDisplay} />）
              </span>
            </div>
          )}
          {practiceStatus[activeProblem.id] === 'wrong' && (
            <div className="rounded-lg bg-rose-100 border border-rose-300 px-3.5 py-2.5 text-xs sm:text-sm text-rose-900 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold">
                <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
                <span>先別灰心！先點「偷看提示」或把你的算式丟給右側家教抓錯！</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAskTutor(
                    {
                      kind: 'problem',
                      id: activeProblem.id,
                      title: activeProblem.title,
                      summaryText: `學生類題作答為「${practiceInputs[activeProblem.id] ?? ''}」`,
                    },
                    'find-error'
                  )
                }
                className="px-2.5 py-1 rounded bg-white text-rose-700 border border-rose-300 text-xs font-bold hover:bg-rose-50"
              >
                用家教診斷「{practiceInputs[activeProblem.id]}」
              </button>
            </div>
          )}

          {/* 分層提示 */}
          {(hintLevel[activeProblem.id] ?? 0) > 0 && (
            <div className="space-y-1.5 pt-1">
              {activeProblem.practice.hints
                .slice(0, hintLevel[activeProblem.id] ?? 0)
                .map((h, hIdx) => (
                  <div
                    key={hIdx}
                    className="rounded-lg bg-white border border-amber-200 px-3 py-2 text-xs sm:text-sm text-slate-700"
                  >
                    <span className="font-bold text-amber-700 mr-1.5">提示 {hIdx + 1}：</span>
                    <MathText text={h} />
                  </div>
                ))}
            </div>
          )}

          <div className="pt-1">
            <button
              type="button"
              onClick={() =>
                setShowPracticeFull((prev) => ({
                  ...prev,
                  [activeProblem.id]: !prev[activeProblem.id],
                }))
              }
              className="text-xs font-bold text-slate-500 hover:text-slate-800 underline underline-offset-4"
            >
              {showPracticeFull[activeProblem.id] ? '收合類題完整解析' : '真的算不出來？看類題完整解析'}
            </button>
            {showPracticeFull[activeProblem.id] && (
              <div className="mt-2 rounded-lg bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-800">
                <strong>完整解析：</strong>
                <MathText text={activeProblem.practice.fullExplanation} />
                <span className="ml-2 font-bold text-emerald-700">
                  （答案：<MathText text={activeProblem.practice.answerDisplay} />）
                </span>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
