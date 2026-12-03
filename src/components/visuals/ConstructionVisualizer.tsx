import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { MathText } from '../math/MathText';

type Mode = 'rational' | 'irrational';

const RATIONAL_STEPS = [
  {
    title: '步驟 1：先在數線上取基準長度 $2$',
    desc: '從原點 $O$ 往右找到坐標為 $2$ 的點 $P$（因為目標是 $\\frac{2}{3}$，先拿分子 $2$）。',
  },
  {
    title: '步驟 2：畫輔助斜線 $L$ 並踩 3 等分',
    desc: '過 $O$ 畫一條斜線 $L$，用圓規張開固定半徑，依序在 $L$ 上截出等距三點 $A, B, C$（分母是 $3$ 就切 3 段）。',
  },
  {
    title: '步驟 3：連接 $C$ 與 $P$，畫平行線截出 $\\frac{2}{3}$',
    desc: '連出終點線 $\\overline{CP}$，接著過 $A, B$ 作平行 $\\overline{CP}$ 的直線交數線於 $D, E$，最左邊的 $D$ 點就是 $\\frac{2}{3}$！',
  },
];

const IRRATIONAL_STEPS = [
  {
    title: '步驟 1：蓋一個邊長 $1$ 的單位正方形',
    desc: '在 $0$ 到 $1$ 之間作邊長 $1$ 的正方形，由畢氏定理得對角線長 $\\sqrt{1^2+1^2}=\\sqrt{2}$。',
  },
  {
    title: '步驟 2：用圓規把對角線 $\\sqrt{2}$ 擺到數線上',
    desc: '圓規針插在原點 $O$，半徑取對角線 $\\sqrt{2}$ 往下畫弧，交數線正半軸的位置就是 $\\sqrt{2} \\approx 1.414$！',
  },
  {
    title: '步驟 3：從 $\\sqrt{2}$ 往上長高 $1$ 單位，再畫弧得 $\\sqrt{3}$',
    desc: '過數線上的 $\\sqrt{2}$ 垂直往上畫長 $1$ 的線段，新斜邊長 $\\sqrt{(\\sqrt{2})^2+1^2}=\\sqrt{3}$，以 $O$ 為圓心畫弧就找到 $\\sqrt{3} \\approx 1.732$！',
  },
];

export const ConstructionVisualizer: React.FC = () => {
  const [mode, setMode] = useState<Mode>('rational');
  const [step, setStep] = useState(1);

  const steps = mode === 'rational' ? RATIONAL_STEPS : IRRATIONAL_STEPS;
  const activeStep = steps[step - 1];

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setStep(1);
  };

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            尺規作圖步進演示：{mode === 'rational' ? '找出有理數 2/3' : '找出無理數 √2 與 √3'}
          </h4>
        </div>
        <div className="flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => handleModeChange('rational')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'rational' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            有理數 2/3
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('irrational')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'irrational' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            無理數 √2, √3
          </button>
        </div>
      </div>

      {/* SVG 画布 */}
      <div className="rounded-lg bg-white border border-slate-200 p-2 overflow-hidden">
        {mode === 'rational' ? (
          <svg viewBox="0 0 420 200" className="w-full h-auto max-h-52">
            {/* 數線 */}
            <line x1="30" y1="165" x2="395" y2="165" stroke="#334155" strokeWidth="2" />
            <polygon points="395,165 387,161 387,169" fill="#334155" />
            {/* 原點 O 與 P(2) */}
            <circle cx="65" cy="165" r="4" fill="#1E293B" />
            <text x="60" y="185" fontSize="13" fill="#1E293B" fontWeight="bold">O(0)</text>

            <circle cx="305" cy="165" r="4" fill="#2563EB" />
            <text x="295" y="185" fontSize="13" fill="#2563EB" fontWeight="bold">P(2)</text>

            {/* 步驟 2：斜線 L 與 A, B, C */}
            {step >= 2 && (
              <g>
                <line x1="65" y1="165" x2="235" y2="25" stroke="#64748B" strokeWidth="1.8" />
                <text x="240" y="30" fontSize="13" fill="#475569" fontStyle="italic">L</text>
                {[
                  { x: 115, y: 124, label: 'A' },
                  { x: 165, y: 83, label: 'B' },
                  { x: 215, y: 42, label: 'C' },
                ].map((pt) => (
                  <g key={pt.label}>
                    <circle cx={pt.x} cy={pt.y} r="4" fill="#D97706" />
                    <text x={pt.x - 16} y={pt.y - 4} fontSize="12" fill="#B45309" fontWeight="bold">
                      {pt.label}
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* 步驟 3：連線 CP 與平行線 AD, BE */}
            {step >= 3 && (
              <g>
                <line x1="215" y1="42" x2="305" y2="165" stroke="#059669" strokeWidth="2" />
                <line x1="165" y1="83" x2="225" y2="165" stroke="#059669" strokeWidth="1.8" strokeDasharray="5 3" />
                <line x1="115" y1="124" x2="145" y2="165" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
                <circle cx="225" cy="165" r="3.5" fill="#059669" />
                <text x="220" y="183" fontSize="12" fill="#059669">E(4/3)</text>
                <circle cx="145" cy="165" r="5" fill="#DC2626" />
                <text x="128" y="186" fontSize="13" fill="#DC2626" fontWeight="bold">D(2/3)</text>
              </g>
            )}
          </svg>
        ) : (
          <svg viewBox="0 0 420 200" className="w-full h-auto max-h-52">
            {/* 數線 */}
            <line x1="35" y1="165" x2="395" y2="165" stroke="#334155" strokeWidth="2" />
            <polygon points="395,165 387,161 387,169" fill="#334155" />
            {/* 刻度: 1 單位 = 110px; 0 at x=70 */}
            <circle cx="70" cy="165" r="4" fill="#1E293B" />
            <text x="64" y="185" fontSize="13" fill="#1E293B" fontWeight="bold">0</text>
            <circle cx="180" cy="165" r="3.5" fill="#475569" />
            <text x="176" y="185" fontSize="13" fill="#475569">1</text>
            <circle cx="290" cy="165" r="3.5" fill="#475569" />
            <text x="286" y="185" fontSize="13" fill="#475569">2</text>

            {/* 步驟 1：單位正方形 */}
            <rect x="70" y="55" width="110" height="110" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="70" y1="165" x2="180" y2="55" stroke="#2563EB" strokeWidth="2.5" />
            <text x="108" y="102" fontSize="13" fill="#1D4ED8" fontWeight="bold">√2</text>

            {/* 步驟 2：畫弧到 √2 (70 + 110*1.414 = 225.5) */}
            {step >= 2 && (
              <g>
                <path
                  d="M 180 55 A 155.5 155.5 0 0 1 225.5 165"
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                <circle cx="225.5" cy="165" r="4.5" fill="#D97706" />
                <text x="218" y="186" fontSize="13" fill="#B45309" fontWeight="bold">√2</text>
              </g>
            )}

            {/* 步驟 3：從 √2 往上作高 1 並畫弧到 √3 (70 + 110*1.732 = 260.5) */}
            {step >= 3 && (
              <g>
                <line x1="225.5" y1="165" x2="225.5" y2="55" stroke="#059669" strokeWidth="2" />
                <text x="230" y="112" fontSize="12" fill="#059669" fontWeight="bold">1</text>
                <line x1="70" y1="165" x2="225.5" y2="55" stroke="#DC2626" strokeWidth="2.5" />
                <text x="148" y="128" fontSize="13" fill="#DC2626" fontWeight="bold">√3</text>
                <path
                  d="M 225.5 55 A 190.5 190.5 0 0 1 260.5 165"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                <circle cx="260.5" cy="165" r="5" fill="#DC2626" />
                <text x="255" y="186" fontSize="13" fill="#DC2626" fontWeight="bold">√3</text>
              </g>
            )}
          </svg>
        )}
      </div>

      {/* 步驟解說與控制 */}
      <div className="mt-3 rounded-lg bg-white border border-slate-200 p-3">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="text-sm font-bold text-blue-800">
            <MathText text={activeStep.title} />
          </div>
          <span className="text-xs font-mono text-slate-500">
            {step} / {steps.length}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          <MathText text={activeStep.desc} />
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 border border-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            重來
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={step <= 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 disabled:opacity-40 hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
              上一步
            </button>
            <button
              type="button"
              disabled={step >= steps.length}
              onClick={() => setStep((s) => Math.min(steps.length, s + 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white disabled:opacity-40 hover:bg-blue-700"
            >
              下一步
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
