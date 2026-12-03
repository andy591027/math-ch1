import React, { useState } from 'react';
import { MathText } from '../math/MathText';

export const AbsoluteValueLab: React.FC = () => {
  const [xVal, setXVal] = useState<number>(1.5);

  const dLeft = Math.abs(xVal + 2);
  const dRight = Math.abs(xVal - 3);
  const total = Number((dLeft + dRight).toFixed(2));
  const isSatisfied = total > 7;

  const regionInfo =
    xVal >= 3
      ? { label: '區間 ①：$x \\ge 3$', expr: '$(x+2) + (x-3) = 2x - 1$', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' }
      : xVal >= -2
      ? { label: '區間 ②：$-2 \\le x < 3$', expr: '$(x+2) - (x-3) = 5$（恆等於 5！）', color: 'text-amber-700 bg-amber-50 border-amber-200' }
      : { label: '區間 ③：$x < -2$', expr: '$-(x+2) - (x-3) = -2x + 1$', color: 'text-blue-700 bg-blue-50 border-blue-200' };

  // 座標映射：數線範圍 [-6, 7] -> SVG x [30, 390]
  const toSvgX = (val: number) => 30 + ((val - -6) / (7 - -6)) * 360;
  const xPos = toSvgX(xVal);
  const posNeg2 = toSvgX(-2);
  const pos3 = toSvgX(3);

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            數線距離實驗室：<MathText text="$|x + 2| + |x - 3| > 7$" />
          </h4>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-xs font-bold border ${
            isSatisfied
              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
              : 'bg-rose-100 text-rose-800 border-rose-300'
          }`}
        >
          總距離 = {total} {isSatisfied ? '> 7（符合解答！）' : '≤ 7（不符合）'}
        </div>
      </div>

      {/* SVG 數線 */}
      <div className="rounded-lg bg-white border border-slate-200 p-2 overflow-hidden">
        <svg viewBox="0 0 420 140" className="w-full h-auto">
          {/* 解答區高亮 (-inf, -3) U (4, inf) */}
          <line x1="20" y1="88" x2={toSvgX(-3)} y2="88" stroke="#10B981" strokeWidth="6" strokeOpacity="0.3" />
          <line x1={toSvgX(4)} y1="88" x2="400" y2="88" stroke="#10B981" strokeWidth="6" strokeOpacity="0.3" />

          {/* 主數線 */}
          <line x1="20" y1="88" x2="402" y2="88" stroke="#334155" strokeWidth="2" />
          <polygon points="405,88 397,84 397,92" fill="#334155" />

          {/* 刻度 */}
          {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((tick) => {
            const tx = toSvgX(tick);
            const isKey = tick === -2 || tick === 3;
            const isBound = tick === -3 || tick === 4;
            return (
              <g key={tick}>
                <line
                  x1={tx}
                  y1={isKey ? 81 : 84}
                  x2={tx}
                  y2={isKey ? 95 : 92}
                  stroke={isKey ? '#1D4ED8' : '#64748B'}
                  strokeWidth={isKey ? 2 : 1.2}
                />
                <text
                  x={tx}
                  y="112"
                  textAnchor="middle"
                  fontSize={isKey ? 12 : 10}
                  fontWeight={isKey ? 'bold' : 'normal'}
                  fill={isKey ? '#1D4ED8' : '#475569'}
                >
                  {tick}
                </text>
                {isBound && (
                  <circle cx={tx} cy="88" r="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
                )}
              </g>
            );
          })}

          {/* |x+2| 藍色距離弧線 */}
          <line x1={posNeg2} y1="62" x2={xPos} y2="62" stroke="#2563EB" strokeWidth="3" />
          <text
            x={(posNeg2 + xPos) / 2}
            y="55"
            textAnchor="middle"
            fontSize="11"
            fill="#2563EB"
            fontWeight="bold"
          >
            |x+2|={dLeft.toFixed(1)}
          </text>

          {/* |x-3| 橘色距離弧線 */}
          <line x1={pos3} y1="40" x2={xPos} y2="40" stroke="#D97706" strokeWidth="3" />
          <text
            x={(pos3 + xPos) / 2}
            y="33"
            textAnchor="middle"
            fontSize="11"
            fill="#B45309"
            fontWeight="bold"
          >
            |x-3|={dRight.toFixed(1)}
          </text>

          {/* 當前動點 x */}
          <line x1={xPos} y1="36" x2={xPos} y2="88" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx={xPos} cy="88" r="6" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          <text x={xPos} y="130" textAnchor="middle" fontSize="12" fill="#DC2626" fontWeight="bold">
            x = {xVal.toFixed(1)}
          </text>
        </svg>
      </div>

      {/* 滑桿控制 */}
      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-600 whitespace-nowrap">拖曳動點 x：</span>
          <input
            type="range"
            min={-6}
            max={7}
            step={0.5}
            value={xVal}
            onChange={(e) => setXVal(parseFloat(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-blue-700 w-12 text-right">
            {xVal.toFixed(1)}
          </span>
        </div>

        <div className={`rounded-lg border p-2.5 text-xs sm:text-sm ${regionInfo.color}`}>
          <div className="font-bold">
            <MathText text={`目前位於 ${regionInfo.label}`} />
          </div>
          <div className="mt-0.5">
            去絕對值後的算式：<MathText text={regionInfo.expr} />
          </div>
        </div>
      </div>
    </div>
  );
};
