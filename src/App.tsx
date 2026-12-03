import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bot,
  Calculator,
  CheckCircle2,
  GraduationCap,
  Layers,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';
import { CHAPTERS } from './data/chapters';
import type { TutorContextPayload } from './types/curriculum';
import { buildOfflineTutorReply, type QuickActionType, type TutorMessage } from './utils/tutorEngine';
import { ConceptDecoder } from './components/ConceptDecoder';
import { StepSolver } from './components/StepSolver';
import { MistakesBoard } from './components/MistakesBoard';
import { GuidedTutor } from './components/GuidedTutor';

type ActiveTab = 'concepts' | 'problems' | 'mistakes';

const STORAGE_KEYS = {
  takeaways: 'math_ch1_takeaways_v1',
  solved: 'math_ch1_solved_v1',
  geminiKey: 'math_ch1_gemini_key_v1',
};

const INITIAL_WELCOME: TutorMessage = {
  id: 'welcome-1',
  role: 'tutor',
  mode: 'offline',
  timestamp: Date.now(),
  text: '嗨！我是你的高一數學家教 👋\n\n看到課本符號霧煞煞，或是算到一半跟解答不一樣嗎？\n你可以隨時點任何一個觀念或解題步驟旁的「問家教」，或是直接點上面的快捷求助按鈕，我會用**白話＋不直接給答案**的方式一步步陪你推過去！',
};

export function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const chapter = CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];

  const [activeTab, setActiveTab] = useState<ActiveTab>('concepts');
  const [focusedConceptId, setFocusedConceptId] = useState<string | null>(null);
  const [filterProblemByConcept, setFilterProblemByConcept] = useState<string | null>(null);
  const [showDesktopTutor, setShowDesktopTutor] = useState(true);
  const [isMobileTutorOpen, setIsMobileTutorOpen] = useState(false);

  const [checkedTakeaways, setCheckedTakeaways] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.takeaways);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [solvedProblems, setSolvedProblems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.solved);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [geminiKey, setGeminiKey] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.geminiKey) ?? '';
    } catch {
      return '';
    }
  });

  const [tutorContext, setTutorContext] = useState<TutorContextPayload>({
    kind: 'general',
    title: '第 1 章《數與式》總覽',
    summaryText: chapter.subtitle,
  });

  const [messages, setMessages] = useState<TutorMessage[]>([INITIAL_WELCOME]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.takeaways, JSON.stringify(checkedTakeaways));
    } catch {
      // ignore storage errors
    }
  }, [checkedTakeaways]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.solved, JSON.stringify(solvedProblems));
    } catch {
      // ignore storage errors
    }
  }, [solvedProblems]);

  const handleSaveGeminiKey = (key: string) => {
    setGeminiKey(key);
    try {
      if (key) localStorage.setItem(STORAGE_KEYS.geminiKey, key);
      else localStorage.removeItem(STORAGE_KEYS.geminiKey);
    } catch {
      // ignore
    }
  };

  const totalCheckpoints = chapter.concepts.length * 3 + chapter.problems.length;
  const completedCount = useMemo(() => {
    let tCount = 0;
    for (const c of chapter.concepts) {
      for (let idx = 0; idx < c.keyTakeaways.length; idx++) {
        if (checkedTakeaways[`${c.id}-${idx}`]) tCount += 1;
      }
    }
    const pCount = chapter.problems.filter((p) => !!solvedProblems[p.id]).length;
    return tCount + pCount;
  }, [chapter, checkedTakeaways, solvedProblems]);

  const handleSelectChapter = (nextId: string) => {
    const nextChapter = CHAPTERS.find((c) => c.id === nextId);
    if (!nextChapter) return;
    setActiveChapterId(nextId);
    setFocusedConceptId(null);
    setFilterProblemByConcept(null);
    setTutorContext({
      kind: 'general',
      title: `${nextChapter.numberLabel}《${nextChapter.title}》總覽`,
      summaryText: nextChapter.subtitle,
    });
  };

  const progressPct = Math.round((completedCount / Math.max(1, totalCheckpoints)) * 100);

  const handleToggleTakeaway = (key: string) => {
    setCheckedTakeaways((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleMarkSolved = (problemId: string) => {
    setSolvedProblems((prev) => ({ ...prev, [problemId]: true }));
  };

  const handleAskTutor = (
    ctx: TutorContextPayload,
    autoAction?: QuickActionType
  ) => {
    setTutorContext(ctx);
    setShowDesktopTutor(true);
    setIsMobileTutorOpen(true);

    if (autoAction) {
      const labelMap: Record<QuickActionType, string> = {
        simpler: `請用更白話解釋：${ctx.title}${ctx.stepNumber ? ` 第 ${ctx.stepNumber} 步` : ''}`,
        'next-hint': `給我「${ctx.title}」的下一步提示，先別給答案`,
        'find-error': `幫我看看「${ctx.title}」哪裡算錯了`,
        traps: `「${ctx.title}」最容易踩哪個雷？`,
      };
      const userMsg: TutorMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        mode: 'offline',
        text: labelMap[autoAction],
        timestamp: Date.now(),
      };
      const replyText = buildOfflineTutorReply(
        autoAction,
        ctx.summaryText.includes('學生類題作答為') ? ctx.summaryText : '',
        ctx,
        chapter.concepts,
        chapter.problems
      );
      const tutorMsg: TutorMessage = {
        id: `t-${Date.now() + 1}`,
        role: 'tutor',
        mode: 'offline',
        text: replyText,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg, tutorMsg]);
    }
  };

  const handleJumpToConcept = (conceptId: string) => {
    setFocusedConceptId(conceptId);
    setActiveTab('concepts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToProblems = (conceptId: string) => {
    setFilterProblemByConcept(conceptId);
    setActiveTab('problems');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 頂部導航列 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Brand + 章節切換 */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                    高一數學・{chapter.numberLabel}
                  </span>
                  <h1 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {chapter.title}・白話防跳步互動家教站
                  </h1>
                </div>
                <p className="hidden sm:block text-[11px] text-slate-500">
                  {chapter.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-amber-50 p-1 rounded-xl border border-amber-200 text-xs font-bold">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`px-2.5 py-1 rounded-lg transition ${
                    ch.id === chapter.id
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  {ch.numberLabel} {ch.title}
                </button>
              ))}
            </div>
          </div>

          {/* 視圖切換標籤 */}
          <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('concepts')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'concepts'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>觀念拆解 ({chapter.concepts.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('problems')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'problems'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>考題詳解 ({chapter.problems.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mistakes')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'mistakes'
                  ? 'bg-white text-rose-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>易錯雷區 ({chapter.mistakes.length})</span>
            </button>
          </nav>

          {/* 進度條與家教欄開關 */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <div className="text-xs">
                <span className="font-bold text-slate-700">學習進度 {progressPct}%</span>
                <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden mt-0.5">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowDesktopTutor((v) => !v)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              {showDesktopTutor ? (
                <>
                  <PanelRightClose className="w-4 h-4 text-slate-500" />
                  收合家教
                </>
              ) : (
                <>
                  <PanelRightOpen className="w-4 h-4 text-blue-600" />
                  開啟家教
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 主內容區 */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-5 flex gap-6 items-start">
        <div className="flex-1 min-w-0 space-y-4">
          {/* 頂部快速導覽提醒條 */}
          <div className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 shadow-sm">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
              <Calculator className="w-4 h-4 shrink-0 text-blue-200" />
              <span>
                <strong>核心原則：</strong>先懂生活比喻再看公式 → 步步看懂理由再算類題 → 卡關隨時按「問家教」！
              </span>
            </div>
            <span className="text-[11px] bg-white/15 px-2.5 py-0.5 rounded-full font-bold">
              已完成 {completedCount} / {totalCheckpoints} 個檢核點
            </span>
          </div>

          {activeTab === 'concepts' && (
            <ConceptDecoder
              concepts={chapter.concepts}
              checkedTakeaways={checkedTakeaways}
              onToggleTakeaway={handleToggleTakeaway}
              onAskTutor={handleAskTutor}
              onJumpToProblems={handleJumpToProblems}
              focusedConceptId={focusedConceptId}
            />
          )}

          {activeTab === 'problems' && (
            <StepSolver
              problems={chapter.problems}
              solvedProblems={solvedProblems}
              onMarkSolved={handleMarkSolved}
              onAskTutor={handleAskTutor}
              onJumpToConcept={handleJumpToConcept}
              filterByConceptId={filterProblemByConcept}
              onClearConceptFilter={() => setFilterProblemByConcept(null)}
            />
          )}

          {activeTab === 'mistakes' && (
            <MistakesBoard
              mistakes={chapter.mistakes}
              onJumpToConcept={handleJumpToConcept}
            />
          )}
        </div>

        {/* 右側互動家教 */}
        <GuidedTutor
          context={tutorContext}
          concepts={chapter.concepts}
          problems={chapter.problems}
          messages={messages}
          onAppendMessage={(m) => setMessages((prev) => [...prev, m])}
          onClearMessages={() => setMessages([INITIAL_WELCOME])}
          geminiKey={geminiKey}
          onSaveGeminiKey={handleSaveGeminiKey}
          isOpenMobile={isMobileTutorOpen}
          onCloseMobile={() => setIsMobileTutorOpen(false)}
          showDesktop={showDesktopTutor}
        />
      </main>

      {/* 手機版右下角浮動「召喚家教」圓鈕 */}
      <button
        type="button"
        onClick={() => setIsMobileTutorOpen(true)}
        className="lg:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-blue-600 text-white font-bold text-sm shadow-lg hover:bg-blue-700 active:scale-95 transition"
      >
        <Bot className="w-5 h-5" />
        <span>召喚家教</span>
      </button>
    </div>
  );
}

export default App;
