import React, { useState } from 'react';
import { MathText } from '../math/MathText';

type LogLabMode = 'digits' | 'quake-db';

export const CommonLogLab: React.FC = () => {
  const [mode, setMode] = useState<LogLabMode>('digits');
  const [logVal, setLogVal] = useState<number>(2.5);
  const [m1, setM1] = useState<number>(5.0);
  const [m2, setM2] = useState<number>(3.0);
  const [hornPower, setHornPower] = useState<number>(3); // 10^hornPower 支氣笛

  // 模式一：位數與對數翻譯
  const actualVal = Math.pow(10, logVal);
  const floorInt = Math.floor(logVal);
  const isGeOne = logVal >= 0;
  const digitSummary = isGeOne
    ? `因為 $${floorInt} \\le \\log a < ${floorInt + 1}$，所以 $10^{${floorInt}} \\le a < 10^{${floorInt + 1}}$，整數部分為 **${floorInt + 1} 位數**！`
    : `因為 $${floorInt} \\le \\log a < ${floorInt + 1}$，所以 $10^{${floorInt}} \\le a < 10^{${floorInt + 1}}$，在小數點後 **第 ${Math.abs(floorInt)} 位** 開始不為 0！`;

  const sciMantissa = Math.pow(10, logVal - floorInt);
  const formattedVal =
    actualVal >= 1
      ? actualVal >= 10000
        ? `${sciMantissa.toFixed(2)} \\times 10^{${floorInt}}`
        : actualVal.toFixed(2).replace(/\.?0+$/, '')
      : actualVal.toFixed(Math.min(6, Math.abs(floorInt) + 2));

  // SVG 對數刻度位置 (-4 到 5.5)
  const toSvgX = (lv: number) => 35 + ((lv - -4) / (5.5 - -4)) * 350;
  const curX = toSvgX(logVal);

  // 模式二：地震與分貝
  const quakeDiff = Math.max(0, m1 - m2);
  const energyRatio = Math.pow(10, 1.5 * quakeDiff);
  const hornCount = Math.pow(10, hornPower);
  const hornDb = 80 + 20 * hornPower;

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            常用對數實驗室：位數偵測器 ＆ 地震／分貝倍率對照
          </h4>
        </div>
        <div className="flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode('digits')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'digits' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            位數與 10 倍律
          </button>
          <button
            type="button"
            onClick={() => setMode('quake-db')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'quake-db' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            地震 ＆ 氣笛分貝
          </button>
        </div>
      </div>

      {mode === 'digits' ? (
        <>
          {/* 對數數線 */}
          <div className="rounded-lg bg-white border border-slate-200 p-2 overflow-hidden">
            <svg viewBox="0 0 420 115" className="w-full h-auto max-h-36">
              <line x1="25" y1="62" x2="395" y2="62" stroke="#334155" strokeWidth="2" />
              <polygon points="398,62 390,58 390,66" fill="#334155" />

              {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((tk) => {
                const tx = toSvgX(tk);
                const isFloor = tk === floorInt;
                return (
                  <g key={tk}>
                    <line
                      x1={tx}
                      y1={isFloor ? 52 : 56}
                      x2={tx}
                      y2={isFloor ? 72 : 68}
                      stroke={isFloor ? '#2563EB' : '#64748B'}
                      strokeWidth={isFloor ? 2.5 : 1.2}
                    />
                    <text
                      x={tx}
                      y="86"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight={isFloor ? 'bold' : 'normal'}
                      fill={isFloor ? '#2563EB' : '#475569'}
                    >
                      {tk}
                    </text>
                    <text x={tx} y="102" textAnchor="middle" fontSize="9" fill="#94A3B8">
                      10^{tk}
                    </text>
                  </g>
                );
              })}

              <circle cx={curX} cy="62" r="6" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
              <text
                x={Math.min(355, Math.max(65, curX))}
                y="34"
                textAnchor="middle"
                fontSize="11"
                fill="#DC2626"
                fontWeight="bold"
              >
                log a = {logVal.toFixed(1)}（10^{logVal.toFixed(1)}）
              </text>
            </svg>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-600 whitespace-nowrap">拖曳 log a：</span>
            <input
              type="range"
              min={-4}
              max={5.5}
              step={0.1}
              value={logVal}
              onChange={(e) => setLogVal(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <span className="text-xs font-mono font-bold text-blue-700 w-12 text-right">
              {logVal.toFixed(1)}
            </span>
          </div>

          <div className="rounded-lg bg-white border border-blue-200 p-3 text-xs sm:text-sm space-y-1.5">
            <div className="font-bold text-slate-900">
              <MathText text={`雙向翻譯：$a = 10^{${logVal.toFixed(1)}} \\approx ${formattedVal}$`} />
            </div>
            <div className="text-slate-700">
              <MathText text={digitSummary} />
            </div>
            <div className="text-xs text-slate-500">
              <MathText text={`小提示：每把 $\\log a$ 往右拉 $+1$，原數 $a$ 就會立刻放大 **10 倍**！`} />
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* 地震規模計算 */}
          <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-2">
            <div className="text-xs font-extrabold text-indigo-800">
              🌋 芮氏地震規模能量比（例題 4）
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-16 font-bold text-slate-600">較強 M₁：</span>
                <input
                  type="range"
                  min={3}
                  max={8}
                  step={0.5}
                  value={m1}
                  onChange={(e) => setM1(Math.max(m2, Number(e.target.value)))}
                  className="w-full accent-indigo-600"
                />
                <span className="font-mono font-bold text-indigo-700 w-8">{m1.toFixed(1)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 font-bold text-slate-600">較弱 M₂：</span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={0.5}
                  value={m2}
                  onChange={(e) => setM2(Math.min(m1, Number(e.target.value)))}
                  className="w-full accent-slate-500"
                />
                <span className="font-mono font-bold text-slate-700 w-8">{m2.toFixed(1)}</span>
              </div>
            </div>
            <div className="rounded-md bg-indigo-50 border border-indigo-200 p-2 text-xs text-indigo-950">
              <MathText
                text={`規模相差 $${quakeDiff.toFixed(1)}$ → 能量相差 $10^{1.5\\times ${quakeDiff.toFixed(1)}} = 10^{${(1.5 * quakeDiff).toFixed(2).replace(/\.?0+$/, '')}} \\approx ${Math.round(energyRatio).toLocaleString()}$ 倍！`}
              />
            </div>
          </div>

          {/* 氣笛分貝疊加 */}
          <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-2">
            <div className="text-xs font-extrabold text-amber-800">
              📣 瓦斯氣笛分貝疊加（學習活動題 5）
            </div>
            <div className="text-xs text-slate-600">
              <MathText text={"單支氣笛 $= 80\\text{ dB}$，同時吹響幾支？"} />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setHornPower(p)}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold border transition ${
                    hornPower === p
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {Math.pow(10, p).toLocaleString()} 支
                </button>
              ))}
            </div>
            <div className="rounded-md bg-amber-50 border border-amber-200 p-2 text-xs text-amber-950">
              <MathText
                text={`總聲壓變 $${hornCount.toLocaleString()}$ 倍（$10^{${hornPower}}$ 倍）→ 分貝數為 $80 + 20\\times ${hornPower} =$ **${hornDb} 分貝**！（不是 $80\\times ${hornCount.toLocaleString()}$ 喔！）`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
