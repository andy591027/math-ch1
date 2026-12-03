import React, { useState } from 'react';
import { MathText } from '../math/MathText';

export const AmGmVisualizer: React.FC = () => {
  const [aVal, setAVal] = useState<number>(4);
  const [bVal, setBVal] = useState<number>(12);
  const [lockMode, setLockMode] = useState<'free' | 'fixedSum'>('fixedSum');

  const handleAChange = (nextA: number) => {
    if (lockMode === 'fixedSum') {
      const clamped = Math.min(15, Math.max(1, nextA));
      setAVal(clamped);
      setBVal(16 - clamped);
    } else {
      setAVal(nextA);
    }
  };

  const handleBChange = (nextB: number) => {
    if (lockMode === 'fixedSum') {
      const clamped = Math.min(15, Math.max(1, nextB));
      setBVal(clamped);
      setAVal(16 - clamped);
    } else {
      setBVal(nextB);
    }
  };

  const am = (aVal + bVal) / 2;
  const gm = Math.sqrt(aVal * bVal);
  const isEqual = Math.abs(aVal - bVal) < 0.01;

  // SVG 半圓幾何座標：直徑 AB 畫在 y=165，固定寬度 320px (x 從 50 到 370)
  const total = aVal + bVal;
  const cx = 210; // 圓心 O
  const cy = 165;
  const rPx = 150;
  const xStart = cx - rPx; // A
  const xEnd = cx + rPx; // B
  const ratioA = aVal / total;
  const cPxX = xStart + ratioA * (2 * rPx); // 分點 C
  const dx = cPxX - cx;
  const heightPx = Math.sqrt(Math.max(0, rPx * rPx - dx * dx));
  const dPxY = cy - heightPx; // 圓周點 D

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
            互動家教白板（課本 p.41 半圓圖）
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            算幾不等式幾何拉桿：<MathText text={"$\\frac{a+b}{2} \\ge \\sqrt{ab}$"} />
          </h4>
        </div>
        <div className="flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => {
              setLockMode('fixedSum');
              setAVal(4);
              setBVal(12);
            }}
            className={`px-2.5 py-1 rounded-md transition ${
              lockMode === 'fixedSum' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            固定 a+b=16（看積最大）
          </button>
          <button
            type="button"
            onClick={() => setLockMode('free')}
            className={`px-2.5 py-1 rounded-md transition ${
              lockMode === 'free' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            自由調整 a, b
          </button>
        </div>
      </div>

      {/* SVG 半圓 */}
      <div className="rounded-lg bg-white border border-slate-200 p-2 overflow-hidden">
        <svg viewBox="0 0 420 195" className="w-full h-auto max-h-52">
          {/* 半圓弧 */}
          <path
            d={`M ${xStart} ${cy} A ${rPx} ${rPx} 0 0 1 ${xEnd} ${cy}`}
            fill="#F8FAFC"
            stroke="#64748B"
            strokeWidth="2"
          />
          {/* 直徑 AB */}
          <line x1={xStart} y1={cy} x2={cPxX} y2={cy} stroke="#2563EB" strokeWidth="3.5" />
          <line x1={cPxX} y1={cy} x2={xEnd} y2={cy} stroke="#D97706" strokeWidth="3.5" />

          {/* 半徑 OD（算術平均數） */}
          <line x1={cx} y1={cy} x2={cPxX} y2={dPxY} stroke="#059669" strokeWidth="2.5" strokeDasharray="5 3" />
          {/* 垂線 CD（幾何平均數） */}
          <line x1={cPxX} y1={cy} x2={cPxX} y2={dPxY} stroke="#DC2626" strokeWidth="3" />

          {/* 點與標註 */}
          <circle cx={xStart} cy={cy} r="3.5" fill="#1E293B" />
          <text x={xStart - 10} y={cy + 16} fontSize="12" fill="#1E293B" fontWeight="bold">A</text>

          <circle cx={xEnd} cy={cy} r="3.5" fill="#1E293B" />
          <text x={xEnd + 4} y={cy + 16} fontSize="12" fill="#1E293B" fontWeight="bold">B</text>

          <circle cx={cx} cy={cy} r="4" fill="#059669" />
          <text x={cx - 4} y={cy + 18} fontSize="12" fill="#059669" fontWeight="bold">O</text>

          <circle cx={cPxX} cy={cy} r="4.5" fill="#DC2626" />
          <text x={cPxX - 4} y={cy + 18} fontSize="12" fill="#DC2626" fontWeight="bold">C</text>

          <circle cx={cPxX} cy={dPxY} r="4.5" fill="#1E293B" />
          <text x={cPxX - 5} y={dPxY - 8} fontSize="12" fill="#1E293B" fontWeight="bold">D</text>

          {/* 長度標記 */}
          <text x={(xStart + cPxX) / 2} y={cy - 8} textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="bold">
            a = {aVal}
          </text>
          <text x={(cPxX + xEnd) / 2} y={cy - 8} textAnchor="middle" fontSize="12" fill="#B45309" fontWeight="bold">
            b = {bVal}
          </text>
          <text x={cPxX + 8} y={(cy + dPxY) / 2 + 4} fontSize="12" fill="#DC2626" fontWeight="bold">
            CD = √(ab) = {gm.toFixed(2)}
          </text>
          <text x={(cx + cPxX) / 2 - 38} y={(cy + dPxY) / 2 - 8} fontSize="11" fill="#059669" fontWeight="bold">
            OD = {am.toFixed(2)}
          </text>
        </svg>
      </div>

      {/* 拉桿與即時比較 */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-slate-200">
          <span className="text-xs font-bold text-blue-700">a =</span>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={aVal}
            onChange={(e) => handleAChange(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <span className="font-mono font-bold text-blue-700 w-6 text-right">{aVal}</span>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-slate-200">
          <span className="text-xs font-bold text-amber-700">b =</span>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={bVal}
            onChange={(e) => handleBChange(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
          <span className="font-mono font-bold text-amber-700 w-6 text-right">{bVal}</span>
        </div>
      </div>

      <div
        className={`mt-2.5 rounded-lg border p-2.5 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2 ${
          isEqual
            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
            : 'bg-white border-slate-200 text-slate-700'
        }`}
      >
        <div>
          算術平均 <span className="font-mono font-bold text-emerald-700">{am.toFixed(2)}</span>{' '}
          {isEqual ? '=' : '>'}{' '}
          幾何平均 <span className="font-mono font-bold text-rose-700">{gm.toFixed(2)}</span>
          <span className="ml-2 text-slate-500">（乘積 ab = {aVal * bVal}）</span>
        </div>
        {isEqual ? (
          <span className="text-emerald-700 font-bold">
            ✨ C 與圓心 O 重合，a = b 等號成立！
          </span>
        ) : (
          <span className="text-xs text-slate-500">把 a, b 調成一樣大試試看！</span>
        )}
      </div>
    </div>
  );
};
