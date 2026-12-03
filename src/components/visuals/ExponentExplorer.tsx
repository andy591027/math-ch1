import React, { useState } from 'react';
import { AlertOctagon } from 'lucide-react';
import { MathText } from '../math/MathText';

interface BaseOption {
  label: string;
  value: number;
  latex: string;
}

interface ExpOption {
  id: string;
  labelLatex: string;
  value: number;
  kind: '負整數（取倒數）' | '零指數' | '正整數' | '有理數（開根號）' | '無理數（逼近）';
  explain: (base: BaseOption) => string;
}

const BASES: BaseOption[] = [
  { label: '2', value: 2, latex: '2' },
  { label: '4', value: 4, latex: '4' },
  { label: '1/2', value: 0.5, latex: '\\frac{1}{2}' },
  { label: '9', value: 9, latex: '9' },
];

const EXPS: ExpOption[] = [
  {
    id: 'e-neg2',
    labelLatex: '-2',
    value: -2,
    kind: '負整數（取倒數）',
    explain: (b) =>
      b.value === 0.5
        ? '看到負號先取倒數：$\\left(\\frac{1}{2}\\right)^{-2} = 2^2 = 4$'
        : `看到負號先取倒數：$${b.latex}^{-2} = \\frac{1}{${b.latex}^2} = \\frac{1}{${b.value * b.value}}$`,
  },
  {
    id: 'e-neghalf',
    labelLatex: '-\\frac{1}{2}',
    value: -0.5,
    kind: '有理數（開根號）',
    explain: (b) =>
      b.value === 4
        ? '負號＝倒數、分母 $2$＝開根號：$4^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{4}} = \\frac{1}{2}$'
        : b.value === 9
        ? '負號＝倒數、分母 $2$＝開根號：$9^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{9}} = \\frac{1}{3}$'
        : b.value === 0.5
        ? '負號先翻轉再配根號：$\\left(\\frac{1}{2}\\right)^{-\\frac{1}{2}} = 2^{\\frac{1}{2}} = \\sqrt{2} \\approx 1.414$'
        : '$2^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\approx 0.707$',
  },
  {
    id: 'e-zero',
    labelLatex: '0',
    value: 0,
    kind: '零指數',
    explain: (b) =>
      `只要底數 $\\neq 0$，0 次方一律等於 $1$！即 $${b.value === 0.5 ? '\\left(\\frac{1}{2}\\right)' : b.latex}^0 = 1$`,
  },
  {
    id: 'e-half',
    labelLatex: '\\frac{1}{2}',
    value: 0.5,
    kind: '有理數（開根號）',
    explain: (b) =>
      b.value === 4
        ? '分母 $2$ 代表開平方根：$4^{\\frac{1}{2}} = \\sqrt{4} = 2$'
        : b.value === 9
        ? '分母 $2$ 代表開平方根：$9^{\\frac{1}{2}} = \\sqrt{9} = 3$'
        : b.value === 0.5
        ? '$\\left(\\frac{1}{2}\\right)^{\\frac{1}{2}} = \\frac{1}{\\sqrt{2}} \\approx 0.707$'
        : '$2^{\\frac{1}{2}} = \\sqrt{2} \\approx 1.414$',
  },
  {
    id: 'e-sqrt2',
    labelLatex: '\\sqrt{2}',
    value: Math.SQRT2,
    kind: '無理數（逼近）',
    explain: (b) =>
      `用 $1.4, 1.41, 1.414, \\dots$ 逼近算出：$${b.value === 0.5 ? '\\left(\\frac{1}{2}\\right)' : b.latex}^{\\sqrt{2}} \\approx ${Math.pow(b.value, Math.SQRT2).toFixed(4)}$`,
  },
  {
    id: 'e-2',
    labelLatex: '2',
    value: 2,
    kind: '正整數',
    explain: (b) =>
      b.value === 0.5
        ? '$\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4} = 0.25$'
        : `$${b.latex}^2 = ${b.value * b.value}$`,
  },
];

export const ExponentExplorer: React.FC = () => {
  const [baseIdx, setBaseIdx] = useState(0);
  const [expIdx, setExpIdx] = useState(1);
  const [showForbidden, setShowForbidden] = useState(false);

  const base = BASES[baseIdx];
  const exp = EXPS[expIdx];
  const resultVal = Math.pow(base.value, exp.value);

  // SVG 座標：x 範圍 [-2.5, 2.5]，y 範圍 [0, 10] (超出則截頂標示)
  const toSvgX = (x: number) => 45 + ((x + 2.5) / 5) * 330;
  const clampY = (y: number) => Math.min(10, Math.max(0, y));
  const toSvgY = (y: number) => 145 - (clampY(y) / 10) * 120;

  const curvePoints: string[] = [];
  for (let x = -2.4; x <= 2.41; x += 0.15) {
    const y = Math.pow(base.value, x);
    if (y <= 10.5) {
      curvePoints.push(`${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
    }
  }

  const ptX = toSvgX(exp.value);
  const ptY = toSvgY(resultVal);
  const isCapped = resultVal > 10;

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            指數推廣實驗室：<MathText text={"$a^x$"} /> 如何一路從負整數、0、分數走到無理數？
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setShowForbidden((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200 hover:bg-rose-200/70 transition"
        >
          <AlertOctagon className="w-3.5 h-3.5" />
          {showForbidden ? '收起禁區警報' : '看指數兩大禁區'}
        </button>
      </div>

      {showForbidden && (
        <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs sm:text-sm text-rose-950 space-y-1">
          <div>
            <strong>🔴 禁區 1（底數為 0）：</strong>
            <MathText text={"$0^0$ 與 $0^{-n}$ 都是無意義的（分母不能為 0）。"} />
          </div>
          <div>
            <strong>🔴 禁區 2（分數次方底數不可為負）：</strong>
            <MathText text={"例如 $(-2)^{\\frac{1}{2}} = \\sqrt{-2}$ 在實數中無意義，因此有理數／實數指數律強制規定 $a > 0$！"} />
          </div>
        </div>
      )}

      {/* 選擇底數與指數 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-lg bg-white border border-slate-200 p-2.5">
          <div className="text-xs font-bold text-slate-500 mb-1.5">1. 選擇底數 a（保證 a &gt; 0）：</div>
          <div className="flex flex-wrap gap-1.5">
            {BASES.map((b, i) => (
              <button
                key={b.label}
                type="button"
                onClick={() => setBaseIdx(i)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                  i === baseIdx
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <MathText text={`$${b.latex}$`} />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 p-2.5">
          <div className="text-xs font-bold text-slate-500 mb-1.5">2. 切換指數 x：</div>
          <div className="flex flex-wrap gap-1.5">
            {EXPS.map((ex, i) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => setExpIdx(i)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                  i === expIdx
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <MathText text={`$${ex.labelLatex}$`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SVG 趨勢圖 */}
      <div className="rounded-lg bg-white border border-slate-200 p-2 overflow-hidden">
        <svg viewBox="0 0 420 170" className="w-full h-auto max-h-48">
          {/* 坐標軸 */}
          <line x1="30" y1="145" x2="395" y2="145" stroke="#64748B" strokeWidth="1.5" />
          <line x1={toSvgX(0)} y1="15" x2={toSvgX(0)} y2="155" stroke="#64748B" strokeWidth="1.5" />
          {/* y=1 基準虛線 */}
          <line x1="30" y1={toSvgY(1)} x2="395" y2={toSvgY(1)} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 3" />
          <text x="12" y={toSvgY(1) + 4} fontSize="10" fill="#64748B">y=1</text>

          {/* 指數曲線 */}
          {curvePoints.length > 1 && (
            <polyline
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              points={curvePoints.join(' ')}
            />
          )}

          {/* 必過點 (0, 1) */}
          <circle cx={toSvgX(0)} cy={toSvgY(1)} r="3.5" fill="#059669" />

          {/* 當前點位 */}
          <line x1={ptX} y1="145" x2={ptX} y2={ptY} stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx={ptX} cy={ptY} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x={Math.min(340, Math.max(60, ptX))}
            y={Math.max(22, ptY - 10)}
            textAnchor="middle"
            fontSize="11"
            fill="#DC2626"
            fontWeight="bold"
          >
            {isCapped ? `數值 ${resultVal.toFixed(1)}（已超過頂線 10）` : `y = ${resultVal.toFixed(3).replace(/\.?0+$/, '')}`}
          </text>

          {[-2, -1, 0, 1, 2].map((tk) => (
            <text key={tk} x={toSvgX(tk)} y="162" textAnchor="middle" fontSize="10" fill="#475569">
              {tk}
            </text>
          ))}
        </svg>
      </div>

      {/* 翻譯說明框 */}
      <div className="rounded-lg bg-white border border-blue-200 p-3 text-xs sm:text-sm space-y-1">
        <div className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[11px] font-bold">
          目前型態：{exp.kind}
        </div>
        <div className="text-slate-800 font-medium">
          <MathText text={exp.explain(base)} />
        </div>
      </div>
    </div>
  );
};
