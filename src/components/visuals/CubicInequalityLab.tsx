import React, { useState } from 'react';
import { MathText } from '../math/MathText';

type CubicLabMode = 'cubic' | 'inequality';

interface IneqPreset {
  id: string;
  label: string;
  latex: string;
  normalizedLatex: string;
  criticalPoints: { x: number; label: string; multiplicity: 'odd' | 'even'; closed: boolean }[];
  intervals: { from: string; to: string; sign: '+' | '-'; satisfied: boolean }[];
  answerLatex: string;
  explanation: string;
}

const INEQ_PRESETS: IneqPreset[] = [
  {
    id: 'classic-traps',
    label: '例題7(2) 偶次重根＋恆負二次',
    latex: '(x-2)^2(x+3)(-x^2+x-1) \\ge 0',
    normalizedLatex: '(x-2)^2(x+3)(x^2-x+1) \\le 0',
    criticalPoints: [
      { x: -3, label: '-3', multiplicity: 'odd', closed: true },
      { x: 2, label: '2 (偶次重根)', multiplicity: 'even', closed: true },
    ],
    intervals: [
      { from: '-\\infty', to: '-3', sign: '-', satisfied: true },
      { from: '-3', to: '2', sign: '+', satisfied: false },
      { from: '2', to: '+\\infty', sign: '+', satisfied: false },
    ],
    answerLatex: '$x \\le -3$ 或 $x = 2$',
    explanation:
      '先同乘 $-1$ 把 $-x^2+x-1$ 變成恆正的 $x^2-x+1$（記得 $\\ge$ 轉向成 $\\le$）！$x=2$ 是偶次重根不變號，但因含等號 $\\le 0$，一定要單獨把 $x=2$ 補進答案！',
  },
  {
    id: 'cubic-std',
    label: '三次穿針引線',
    latex: '(x+2)(x-1)(x-3) > 0',
    normalizedLatex: '(x+2)(x-1)(x-3) > 0',
    criticalPoints: [
      { x: -2, label: '-2', multiplicity: 'odd', closed: false },
      { x: 1, label: '1', multiplicity: 'odd', closed: false },
      { x: 3, label: '3', multiplicity: 'odd', closed: false },
    ],
    intervals: [
      { from: '-\\infty', to: '-2', sign: '-', satisfied: false },
      { from: '-2', to: '1', sign: '+', satisfied: true },
      { from: '1', to: '3', sign: '-', satisfied: false },
      { from: '3', to: '+\\infty', sign: '+', satisfied: true },
    ],
    answerLatex: '$-2 < x < 1$ 或 $x > 3$',
    explanation:
      '首項係數已是正數，最右邊 $(3, +\\infty)$ 必為「＋」。三個括號都是一次（奇次方），往左每過一個關鍵點正負號就交替一次（＋ → － → ＋ → －）。',
  },
  {
    id: 'strict-even',
    label: '嚴格不等號排除重根',
    latex: '(x+1)^2(x+2)(x^2+x+3) > 0',
    normalizedLatex: '(x+1)^2(x+2)(x^2+x+3) > 0',
    criticalPoints: [
      { x: -2, label: '-2', multiplicity: 'odd', closed: false },
      { x: -1, label: '-1 (偶次重根)', multiplicity: 'even', closed: false },
    ],
    intervals: [
      { from: '-\\infty', to: '-2', sign: '-', satisfied: false },
      { from: '-2', to: '-1', sign: '+', satisfied: true },
      { from: '-1', to: '+\\infty', sign: '+', satisfied: true },
    ],
    answerLatex: '$x > -2$ 且 $x \\neq -1$',
    explanation:
      '$x^2+x+3$ 判別式 $D < 0$ 恆正可直接忽略；$(x+1)^2$ 在 $x=-1$ 兩側都是正，但題目要求嚴格 $> 0$，所以 $x=-1$ 會讓乘積為 $0$，必須挖空排除！',
  },
];

export const CubicInequalityLab: React.FC = () => {
  const [mode, setMode] = useState<CubicLabMode>('cubic');

  // 模式 A：三次函數 y = a(x-h)^3 + p(x-h) + k
  const [a, setA] = useState<number>(1);
  const [p, setP] = useState<number>(-2);
  const [h, setH] = useState<number>(1);
  const [k, setK] = useState<number>(1);
  const [showTangent, setShowTangent] = useState<boolean>(true);

  // 模式 B：不等式預設切換
  const [ineqIdx, setIneqIdx] = useState<number>(0);
  const activeIneq = INEQ_PRESETS[ineqIdx];

  const W = 400;
  const H = 220;
  const xMin = -4;
  const xMax = 5;
  const yMin = -6;
  const yMax = 6;
  const toSvgX = (x: number) => 24 + ((x - xMin) / (xMax - xMin)) * (W - 44);
  const toSvgY = (y: number) => {
    const clamped = Math.max(yMin - 1.5, Math.min(yMax + 1.5, y));
    return H - 20 - ((clamped - yMin) / (yMax - yMin)) * (H - 38);
  };

  const evalCubic = (x: number) => a * Math.pow(x - h, 3) + p * (x - h) + k;
  const evalTangent = (x: number) => p * (x - h) + k;

  const cubicPath = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = xMin + ((xMax - xMin) * i) / 100;
      const y = evalCubic(x);
      if (y >= yMin - 2 && y <= yMax + 2) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'}${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  })();

  const sameSign = a * p >= 0;

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            三次函數對稱中心 ＆ 高次不等式數線號圖實驗室
          </h4>
        </div>
        <div className="flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode('cubic')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'cubic' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            三次圖形與一次近似
          </button>
          <button
            type="button"
            onClick={() => setMode('inequality')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'inequality' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            高次不等式穿針引線
          </button>
        </div>
      </div>

      {mode === 'cubic' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white rounded-lg border border-slate-200 p-3 text-xs">
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>
                  <MathText text="$a$（首項）" />
                </span>
                <span className="text-amber-700">{a}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={2}
                step={1}
                value={a}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  setA(v === 0 ? 1 : v);
                }}
                className="w-full accent-amber-600"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>
                  <MathText text="$p$（中心斜率）" />
                </span>
                <span className="text-amber-700">{p}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={1}
                value={p}
                onChange={(e) => setP(parseInt(e.target.value, 10))}
                className="w-full accent-amber-600"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>
                  <MathText text="中心 $h$" />
                </span>
                <span className="text-amber-700">{h}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={3}
                step={1}
                value={h}
                onChange={(e) => setH(parseInt(e.target.value, 10))}
                className="w-full accent-amber-600"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>
                  <MathText text="中心 $k$" />
                </span>
                <span className="text-amber-700">{k}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={1}
                value={k}
                onChange={(e) => setK(parseInt(e.target.value, 10))}
                className="w-full accent-amber-600"
              />
            </label>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-2 overflow-hidden">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[460px] mx-auto block">
              {[-3, -2, -1, 0, 1, 2, 3, 4].map((gx) => (
                <line
                  key={`cx-${gx}`}
                  x1={toSvgX(gx)}
                  y1={10}
                  x2={toSvgX(gx)}
                  y2={H - 16}
                  stroke={gx === 0 ? '#64748b' : '#f1f5f9'}
                  strokeWidth={gx === 0 ? 1.4 : 1}
                />
              ))}
              {[-4, -2, 0, 2, 4].map((gy) => (
                <line
                  key={`cy-${gy}`}
                  x1={18}
                  y1={toSvgY(gy)}
                  x2={W - 14}
                  y2={toSvgY(gy)}
                  stroke={gy === 0 ? '#64748b' : '#f1f5f9'}
                  strokeWidth={gy === 0 ? 1.4 : 1}
                />
              ))}

              {/* 一次近似線 */}
              {showTangent && (
                <line
                  x1={toSvgX(h - 2)}
                  y1={toSvgY(evalTangent(h - 2))}
                  x2={toSvgX(h + 2)}
                  y2={toSvgY(evalTangent(h + 2))}
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  strokeDasharray="5 3"
                />
              )}

              {/* 三次曲線 */}
              {cubicPath && <path d={cubicPath} fill="none" stroke="#d97706" strokeWidth={3} />}

              {/* 對稱中心 */}
              <circle
                cx={toSvgX(h)}
                cy={toSvgY(k)}
                r={5}
                fill="#dc2626"
                stroke="#fff"
                strokeWidth={1.5}
              />
              <text x={toSvgX(h) + 8} y={toSvgY(k) - 6} fontSize="10" fontWeight="700" fill="#dc2626">
                對稱中心({h},{k})
              </text>
            </svg>
          </div>

          <div className="rounded-lg bg-white border border-amber-200 p-3 text-xs sm:text-sm space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-slate-900">
                <MathText
                  text={`$y = ${a === 1 ? '' : a === -1 ? '-' : a}(x${h >= 0 ? `-${h}` : `+${Math.abs(h)}`})^3 ${p >= 0 ? '+' : '-'} ${Math.abs(p)}(x${h >= 0 ? `-${h}` : `+${Math.abs(h)}`}) ${k >= 0 ? '+' : '-'} ${Math.abs(k)}$`}
                />
              </div>
              <label className="inline-flex items-center gap-1.5 text-xs text-sky-700 font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTangent}
                  onChange={(e) => setShowTangent(e.target.checked)}
                />
                顯示一次近似直線
              </label>
            </div>
            <div className="text-slate-700">
              口訣判別：
              {sameSign ? (
                <span className="font-bold text-emerald-700">
                  a 與 p 同號（或 p=0）→ 滑溜梯（單調不折返）
                </span>
              ) : (
                <span className="font-bold text-amber-700">
                  a 與 p 異號 → N 字型／倒 N 字型（中間會轉折反彎）
                </span>
              )}
            </div>
            <div className="text-xs text-sky-800">
              在 <MathText text={`$x=${h}$`} /> 附近的一次近似：
              <MathText
                text={`$y = ${p}(x${h >= 0 ? `-${h}` : `+${Math.abs(h)}`}) ${k >= 0 ? '+' : '-'} ${Math.abs(k)}$`}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {INEQ_PRESETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIneqIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                  ineqIdx === idx
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-2 text-xs sm:text-sm">
            <div>
              原不等式：<MathText text={`$${activeIneq.latex}$`} />
            </div>
            <div className="text-indigo-800 font-bold">
              整理首項為正：<MathText text={`$${activeIneq.normalizedLatex}$`} />
            </div>

            {/* 數線號圖 SVG */}
            <svg viewBox="0 0 400 95" className="w-full max-w-[460px] mx-auto block bg-slate-50 rounded-lg border border-slate-100">
              {/* 主數線 */}
              <line x1={20} y1={52} x2={380} y2={52} stroke="#334155" strokeWidth={2} />
              <polygon points="380,48 390,52 380,56" fill="#334155" />

              {(() => {
                const pts = activeIneq.criticalPoints;
                const count = activeIneq.intervals.length;
                const step = 320 / count;
                return (
                  <>
                    {activeIneq.intervals.map((iv, i) => {
                      const xStart = 35 + i * step;
                      const xMid = xStart + step / 2;
                      return (
                        <g key={i}>
                          {iv.satisfied && (
                            <line
                              x1={i === 0 ? 22 : xStart}
                              y1={52}
                              x2={i === count - 1 ? 378 : xStart + step}
                              y2={52}
                              stroke="#10b981"
                              strokeWidth={5}
                            />
                          )}
                          <rect
                            x={xMid - 14}
                            y={14}
                            width={28}
                            height={22}
                            rx={6}
                            fill={iv.sign === '+' ? '#dbeafe' : '#ffe4e6'}
                          />
                          <text
                            x={xMid}
                            y={29}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill={iv.sign === '+' ? '#1d4ed8' : '#be123c'}
                          >
                            {iv.sign}
                          </text>
                        </g>
                      );
                    })}

                    {pts.map((pt, pIdx) => {
                      const cx = 35 + (pIdx + 1) * step;
                      return (
                        <g key={pt.label}>
                          <circle
                            cx={cx}
                            cy={52}
                            r={6}
                            fill={pt.closed ? '#10b981' : '#ffffff'}
                            stroke={pt.closed ? '#065f46' : '#ef4444'}
                            strokeWidth={2.5}
                          />
                          <text
                            x={cx}
                            y={78}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="700"
                            fill="#0f172a"
                          >
                            {pt.label}
                          </text>
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>

            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 font-bold text-emerald-900">
              正確解集：<MathText text={activeIneq.answerLatex} />
            </div>
            <div className="text-xs text-slate-600 leading-relaxed">
              <MathText text={activeIneq.explanation} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
