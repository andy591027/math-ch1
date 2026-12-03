import React, { useState } from 'react';
import { MathText } from '../math/MathText';

type SimMode = 'cobalt' | 'hyacinth';

export const HalfLifeLab: React.FC = () => {
  const [mode, setMode] = useState<SimMode>('cobalt');
  const [cobaltCycles, setCobaltCycles] = useState<number>(3);
  const [months, setMonths] = useState<number>(9);

  // 鈷-60：100 * (1/2)^cycles, 半衰期 5.2714 年
  const cobaltMass = 100 * Math.pow(0.5, cobaltCycles);
  const cobaltYears = cobaltCycles * 5.2714;

  // 布袋蓮：10 * 5^(months / 3) (因每 2 個月 k 倍，6 個月=3 週期變 250 -> k^3=25 -> k=5^(2/3), 故 t 個月為 10 * 5^(t/3))
  const hyacinthArea = 10 * Math.pow(5, months / 3);

  // SVG 繪圖區
  const pts: string[] = [];
  if (mode === 'cobalt') {
    for (let c = 0; c <= 5; c += 0.25) {
      const x = 40 + (c / 5) * 340;
      const y = 145 - (100 * Math.pow(0.5, c) / 100) * 115;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
  } else {
    for (let m = 0; m <= 10; m += 0.4) {
      const val = 10 * Math.pow(5, m / 3);
      if (val <= 2200) {
        const x = 40 + (m / 10) * 340;
        const y = 145 - (val / 2200) * 115;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
    }
  }

  const curX = mode === 'cobalt' ? 40 + (cobaltCycles / 5) * 340 : 40 + (months / 10) * 340;
  const curY =
    mode === 'cobalt'
      ? 145 - (cobaltMass / 100) * 115
      : 145 - (Math.min(2200, hyacinthArea) / 2200) * 115;

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            實數指數應用實驗室：半衰期衰減 ＆ 週期性倍增
          </h4>
        </div>
        <div className="flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode('cobalt')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'cobalt' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            鈷-60 半衰期（例題 5）
          </button>
          <button
            type="button"
            onClick={() => setMode('hyacinth')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'hyacinth' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            布袋蓮蔓延（習題 9）
          </button>
        </div>
      </div>

      {/* SVG */}
      <div className="rounded-lg bg-white border border-slate-200 p-2 overflow-hidden">
        <svg viewBox="0 0 420 170" className="w-full h-auto max-h-48">
          <line x1="40" y1="145" x2="395" y2="145" stroke="#64748B" strokeWidth="1.5" />
          <line x1="40" y1="20" x2="40" y2="145" stroke="#64748B" strokeWidth="1.5" />

          <polyline
            fill="none"
            stroke={mode === 'cobalt' ? '#2563EB' : '#059669'}
            strokeWidth="2.5"
            points={pts.join(' ')}
          />

          <line x1={curX} y1="145" x2={curX} y2={curY} stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx={curX} cy={curY} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x={Math.min(340, Math.max(85, curX))}
            y={Math.max(24, curY - 10)}
            textAnchor="middle"
            fontSize="11"
            fill="#DC2626"
            fontWeight="bold"
          >
            {mode === 'cobalt'
              ? `${cobaltMass.toFixed(2).replace(/\.?0+$/, '')} 克`
              : `${Math.round(hyacinthArea).toLocaleString()} m²`}
          </text>

          {mode === 'cobalt'
            ? [0, 1, 2, 3, 4, 5].map((c) => (
                <text key={c} x={40 + (c / 5) * 340} y="162" textAnchor="middle" fontSize="10" fill="#475569">
                  {c}次半衰
                </text>
              ))
            : [0, 2, 4, 6, 8, 10].map((m) => (
                <text key={m} x={40 + (m / 10) * 340} y="162" textAnchor="middle" fontSize="10" fill="#475569">
                  {m}個月
                </text>
              ))}
        </svg>
      </div>

      {/* 控制拉桿 */}
      {mode === 'cobalt' ? (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-600 whitespace-nowrap">半衰期次數：</span>
            <input
              type="range"
              min={0}
              max={5}
              step={0.5}
              value={cobaltCycles}
              onChange={(e) => setCobaltCycles(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <span className="text-xs font-mono font-bold text-blue-700 w-16 text-right">
              {cobaltCycles} 次
            </span>
          </div>
          <div className="rounded-lg bg-white border border-slate-200 p-2.5 text-xs sm:text-sm text-slate-800">
            <MathText
              text={`經過 **${cobaltYears.toFixed(4).replace(/\.?0+$/, '')} 年**：$100 \\times \\left(\\frac{1}{2}\\right)^{${cobaltCycles}} = ${cobaltMass.toFixed(2).replace(/\.?0+$/, '')}$ 克（當剩 $12.5$ 克時剛好經歷 $3$ 個半衰期 $= 15.8142$ 年！）`}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-600 whitespace-nowrap">經過月份 t：</span>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <span className="text-xs font-mono font-bold text-emerald-700 w-16 text-right">
              {months} 個月
            </span>
          </div>
          <div className="rounded-lg bg-white border border-slate-200 p-2.5 text-xs sm:text-sm text-slate-800">
            <MathText
              text={`經過 **${months} 個月**（${(months / 2).toFixed(1).replace(/\.0$/, '')} 個「2個月」週期）：面積 $= 10 \\times \\left(5^{\\frac{2}{3}}\\right)^{\\frac{${months}}{2}} \\approx ${Math.round(hyacinthArea).toLocaleString()}$ 平方公尺（第 6 月 $= 250$、第 9 月 $= 1250$！）`}
            />
          </div>
        </div>
      )}
    </div>
  );
};
