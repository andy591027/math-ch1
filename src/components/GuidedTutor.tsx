import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Key,
  Send,
  Sparkles,
  Trash2,
  X,
  AlertCircle,
  MessageSquareHeart,
} from 'lucide-react';
import type { ConceptUnit, ProblemItem, TutorContextPayload } from '../types/curriculum';
import {
  buildOfflineTutorReply,
  callGeminiTutor,
  type QuickActionType,
  type TutorMessage,
} from '../utils/tutorEngine';
import { MathText } from './math/MathText';

interface GuidedTutorProps {
  context: TutorContextPayload;
  concepts: ConceptUnit[];
  problems: ProblemItem[];
  messages: TutorMessage[];
  onAppendMessage: (msg: TutorMessage) => void;
  onClearMessages: () => void;
  geminiKey: string;
  onSaveGeminiKey: (key: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  showDesktop?: boolean;
}

export const GuidedTutor: React.FC<GuidedTutorProps> = ({
  context,
  concepts,
  problems,
  messages,
  onAppendMessage,
  onClearMessages,
  geminiKey,
  onSaveGeminiKey,
  isOpenMobile,
  onCloseMobile,
  showDesktop = true,
}) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [draftKey, setDraftKey] = useState(geminiKey);
  const [apiNotice, setApiNotice] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraftKey(geminiKey);
  }, [geminiKey]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendPrompt = async (action: QuickActionType | 'free', displayLabel: string, rawText: string) => {
    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: displayLabel,
      mode: geminiKey ? 'gemini' : 'offline',
      timestamp: Date.now(),
    };
    onAppendMessage(userMsg);
    setApiNotice(null);

    if (geminiKey.trim() && (action === 'free' || rawText.trim().length > 0)) {
      setIsLoading(true);
      try {
        const replyText = await callGeminiTutor({
          apiKey: geminiKey.trim(),
          userMessage: rawText || displayLabel,
          context,
          history: messages,
        });
        onAppendMessage({
          id: `t-${Date.now()}`,
          role: 'tutor',
          text: replyText,
          mode: 'gemini',
          timestamp: Date.now(),
        });
        setIsLoading(false);
        return;
      } catch (err) {
        const msg = err instanceof Error ? err.message : '連線失敗';
        setApiNotice(`Gemini API 呼叫失敗（${msg}），已自動切換為離線零幻覺教材引擎回覆。`);
      } finally {
        setIsLoading(false);
      }
    }

    const offlineReply = buildOfflineTutorReply(action, rawText, context, concepts, problems);
    onAppendMessage({
      id: `t-${Date.now() + 1}`,
      role: 'tutor',
      text: offlineReply,
      mode: 'offline',
      timestamp: Date.now(),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input.trim();
    setInput('');
    void sendPrompt('free', text, text);
  };

  const handleQuickAction = (action: QuickActionType, label: string) => {
    if (isLoading) return;
    if (action === 'find-error' && input.trim()) {
      const text = input.trim();
      setInput('');
      void sendPrompt('find-error', `幫我抓這段算式哪裡錯：${text}`, text);
      return;
    }
    void sendPrompt(action, label, input.trim());
  };

  const content = (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      {/* 家教標頭 */}
      <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-extrabold truncate">蘇格拉底互動家教</h3>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  geminiKey ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/25 text-blue-200'
                }`}
              >
                {geminiKey ? 'AI 進階版' : '離線零幻覺'}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 truncate">不直接爆雷答案・陪你抓出卡關點</p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setShowKeyModal(true)}
            title="設定選填 Gemini API Key"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <Key className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClearMessages}
            title="清除對話紀錄"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            aria-label="關閉家教面板"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 目前綁定上下文 */}
      <div className="bg-blue-50 border-b border-blue-100 px-3.5 py-2 text-xs text-blue-900 shrink-0">
        <span className="font-bold text-blue-700 mr-1">📍 目前對焦：</span>
        <span className="font-semibold">
          {context.title}
          {context.stepNumber ? `（Step ${context.stepNumber}）` : ''}
        </span>
      </div>

      {/* 快捷求助按鈕 */}
      <div className="p-2.5 bg-slate-50 border-b border-slate-200 grid grid-cols-2 gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => handleQuickAction('simpler', '這段換成更白話的說法')}
          className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition"
        >
          💬 換成更白話的說法
        </button>
        <button
          type="button"
          onClick={() => handleQuickAction('next-hint', '只給我下一步提示，先別給答案')}
          className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition"
        >
          🧭 只給下一步提示
        </button>
        <button
          type="button"
          onClick={() => handleQuickAction('find-error', '我算出來跟你不一樣，幫我找哪裡錯')}
          className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700 hover:border-rose-400 hover:text-rose-700 transition"
        >
          🔍 幫我找算式哪裡錯
        </button>
        <button
          type="button"
          onClick={() => handleQuickAction('traps', '這題最容易踩哪個陷阱？')}
          className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700 hover:border-amber-400 hover:text-amber-700 transition"
        >
          ⚠️ 這題最容易踩哪個雷？
        </button>
      </div>

      {apiNotice && (
        <div className="bg-amber-50 border-b border-amber-200 px-3 py-2 text-[11px] text-amber-900 flex items-center gap-1.5 shrink-0">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>{apiNotice}</span>
        </div>
      )}

      {/* 對話內容區 */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAF8F4]/60">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                m.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-sm'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
              }`}
            >
              {m.role === 'tutor' && (
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 mb-1">
                  <Sparkles className="w-3 h-3 text-blue-500" />
                  <span>{m.mode === 'gemini' ? 'Gemini 蘇格拉底家教' : '教材知識庫引導引擎'}</span>
                </div>
              )}
              <div className="whitespace-pre-line">
                <MathText text={m.text} />
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-3.5 py-2.5 text-xs bg-white border border-slate-200 text-slate-500">
              家教正在檢查你的步驟與條件…
            </div>
          </div>
        )}
      </div>

      {/* 輸入框 */}
      <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 shrink-0">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="貼上你的算式或問題（如：為什麼這步要變號？）"
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-3.5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 transition flex items-center justify-center"
            aria-label="傳送給家教"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Gemini API Key 選填設定彈窗 */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold text-slate-900">
                <MessageSquareHeart className="w-5 h-5 text-blue-600" />
                <span>AI 自由對話升級設定（可選填）</span>
              </div>
              <button
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              本網站預設使用 <strong>100% 離線零幻覺教材引擎</strong>。若希望解鎖任意自由問答與手寫算式逐行批改，可選填你自己的 Google Gemini API Key（僅保存在你的瀏覽器本機 <code>localStorage</code>）。
            </p>
            <input
              type="password"
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
              placeholder="貼上 Gemini API Key（留白即恢復純離線模式）"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onSaveGeminiKey('');
                  setDraftKey('');
                  setShowKeyModal(false);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 border border-slate-200"
              >
                清除金鑰（純離線）
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveGeminiKey(draftKey.trim());
                  setShowKeyModal(false);
                }}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700"
              >
                儲存設定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* 桌機右側常駐欄位 */}
      {showDesktop && (
        <aside className="hidden lg:block w-[360px] xl:w-[390px] shrink-0">
          <div className="sticky top-20 h-[calc(100vh-6.25rem)]">{content}</div>
        </aside>
      )}

      {/* 手機全螢幕抽屜 */}
      {isOpenMobile && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 flex flex-col justify-end">
          <div className="h-[85vh] w-full rounded-t-2xl overflow-hidden">{content}</div>
        </div>
      )}
    </>
  );
};
