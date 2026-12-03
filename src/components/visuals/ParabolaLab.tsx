import React, { useState } from 'react';
import { MathText } from '../math/MathText';

interface IntervalPreset {
  label: string;
  p: number;
  q: number;
}

const INTERVAL_PRESETS: IntervalPreset[] = [
  { label: '無限制 (全體實數)', p: -5, q: 5 },
  { label: '0 ≤ x ≤ 4', p: 0, q: 4 },
  { label: '3 ≤ x ≤ 5', p: 3, q: 5 },
  { label: '-2 ≤ x ≤ 1', p: -2, q: 1 },
];

export const ParabolaLab: React.FC = () => {
  const [a, setA] = useState<number>(1);
  const [h, setH] = useState<number>(2);
  const [k, setK] = useState<number>(-4);
  const [presetIdx, setPresetIdx] = useState<number>(1);

  const preset = INTERVAL_PRESETS[presetIdx];
  const isBounded = presetIdx !== 0;

  const evalF = (x: number) => a * (x - h) * (x - h) + k;

  // 計算標準式 y = ax^2 + bx + c 與判別式 D = -4ak
  const b = -2 * a * h;
  const c = a * h * h + k;
  const disc = b * b - 4 * a * c;

  // 閉區間極值計算
  const vertexInInterval = isBounded && h >= preset.p && h <= preset.q;
  const candidates = isBounded
    ? [
        { x: preset.p, y: evalF(preset.p), role: '左端點' },
        { x: preset.q, y: evalF(preset.q), role: '右端點' },
        ...(vertexInInterval ? [{ x: h, y: k, role: '頂點' }] : []),
      ]
    : [];

  const maxCandidate =
    candidates.length > 0
      ? candidates.reduce((best, cur) => (cur.y > best.y ? cur : best), candidates[0])
      : null;
  const minCandidate =
    candidates.length > 0
      ? candidates.reduce((best, cur) => (cur.y < best.y ? cur : best), candidates[0])
      : null;

  // SVG 座標轉換：x in [-5, 6], y in [-8, 8]
  const W = 400;
  const H = 230;
  const xMin = -5;
  const xMax = 6;
  const yMin = -8;
  const yMax = 8;

  const toSvgX = (x: number) => 28 + ((x - xMin) / (xMax - xMin)) * (W - 48);
  const toSvgY = (y: number) => {
    const clamped = Math.max(yMin - 1, Math.min(yMax + 1, y));
    return H - 22 - ((clamped - yMin) / (yMax - yMin)) * (H - 40);
  };

  // 產生拋物線路徑
  const buildPath = (startX: number, endX: number) => {
    const pts: string[] = [];
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const x = startX + ((endX - startX) * i) / steps;
      const y = evalF(x);
      if (y >= yMin - 2 && y <= yMax + 2) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'}${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };

  const fullPath = buildPath(xMin, xMax);
  const intervalPath = isBounded ? buildPath(preset.p, preset.q) : '';

  const formatNum = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));
  const hExpr = h === 0 ? 'x' : h > 0 ? `(x - ${h})` : `(x + ${Math.abs(h)})`;
  const kExpr = k === 0 ? '' : k > 0 ? ` + ${k}` : ` - ${Math.abs(k)}`;
  const aExpr = a === 1 ? '' : a === -1 ? '-' : `${formatNum(a)}`;

  const vertexDesc = `頂點式：$y = ${aExpr}${h === 0 ? 'x^2' : `${hExpr}^2`}${kExpr}$，頂點 $(${h}, ${k})$，對稱軸 $x = ${h}$`;

  let statusText = '';
  if (Math.abs(disc) < 1e-6) {
    statusText = '與 x 軸相切（$D = 0$，恰有 1 個交點）';
  } else if (disc > 0) {
    statusText = `與 x 軸交於相異兩點（$D = ${formatNum(disc)} > 0$）`;
  } else {
    statusText =
      a > 0
        ? `整個圖形浮在 x 軸上方，函數值恆正（$a > 0$ 且 $D = ${formatNum(disc)} < 0$）`
        : `整個圖形沉在 x 軸下方，函數值恆負（$a < 0$ 且 $D = ${formatNum(disc)} < 0$）`;
  }

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            拋物線平移、判別式與閉區間極值實驗室
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 bg-white border border-slate-200 rounded-lg p-0.5 text-xs font-medium">
          {INTERVAL_PRESETS.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`px-2 py-1 rounded-md transition ${
                presetIdx === idx ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 拉桿控制 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-white rounded-lg border border-slate-200 p-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between font-bold text-slate-700">
            <span>
              <MathText text="開口方向與寬窄 $a$" />
            </span>
            <span className="text-indigo-700">
              {formatNum(a)}（{a > 0 ? '朝上' : '朝下'}）
            </span>
          </div>
          <input
            type="range"
            min={-2}
            max={2}
            step={0.5}
            value={a}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setA(v === 0 ? 0.5 : v);
            }}
            className="w-full accent-indigo-600"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-bold text-slate-700">
            <span>
              <MathText text="左右平移 $h$（左加右減）" />
            </span>
            <span className="text-indigo-700">{h}</span>
          </div>
          <input
            type="range"
            min={-3}
            max={4}
            step={1}
            value={h}
            onChange={(e) => setH(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-600"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-bold text-slate-700">
            <span>
              <MathText text="上下平移 $k$（上加下減）" />
            </span>
            <span className="text-indigo-700">{k}</span>
          </div>
          <input
            type="range"
            min={-5}
            max={5}
            step={1}
            value={k}
            onChange={(e) => setK(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-600"
          />
        </label>
      </div>

      {/* SVG 座標圖 */}
      <div className="bg-white rounded-lg border border-slate-200 p-2 overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[460px] mx-auto block">
          {/* 網格 */}
          {[-4, -2, 0, 2, 4].map((gx) => (
            <line
              key={`gx-${gx}`}
              x1={toSvgX(gx)}
              y1={12}
              x2={toSvgX(gx)}
              y2={H - 18}
              stroke={gx === 0 ? '#64748b' : '#e2e8f0'}
              strokeWidth={gx === 0 ? 1.4 : 0.8}
            />
          ))}
          {[-6, -3, 0, 3, 6].map((gy) => (
            <line
              key={`gy-${gy}`}
              x1={22}
              y1={toSvgY(gy)}
              x2={W - 14}
              y2={toSvgY(gy)}
              stroke={gy === 0 ? '#64748b' : '#e2e8f0'}
              strokeWidth={gy === 0 ? 1.4 : 0.8}
            />
          ))}

          {/* 閉區間陰影 */}
          {isBounded && (
            <rect
              x={toSvgX(preset.p)}
              y={12}
              width={Math.max(2, toSvgX(preset.q) - toSvgX(preset.p))}
              height={H - 30}
              fill="#6366f1"
              fillOpacity={0.08}
            />
          )}

          {/* 對稱軸 x = h */}
          <line
            x1={toSvgX(h)}
            y1={12}
            x2={toSvgX(h)}
            y2={H - 18}
            stroke="#f59e0b"
            strokeWidth={1.3}
            strokeDasharray="4 3"
          />

          {/* 拋物線本體 */}
          {fullPath && (
            <path
              d={fullPath}
              fill="none"
              stroke={isBounded ? '#94a3b8' : '#4f46e5'}
              strokeWidth={isBounded ? 2 : 3}
              strokeDasharray={isBounded ? '4 3' : undefined}
            />
          )}

          {/* 閉區間高亮段 */}
          {isBounded && intervalPath && (
            <path d={intervalPath} fill="none" stroke="#4f46e5" strokeWidth={3.5} />
          )}

          {/* 頂點 */}
          <circle cx={toSvgX(h)} cy={toSvgY(k)} r={4.5} fill="#ef4444" stroke="#fff" strokeWidth={1.5} />
          <text
            x={toSvgX(h) + 7}
            y={toSvgY(k) + (a > 0 ? 14 : -8)}
            fontSize="10"
            fontWeight="700"
            fill="#dc2626"
          >
            頂點({h},{k})
          </text>

          {/* 閉區間端點 */}
          {isBounded &&
            [preset.p, preset.q].map((ep) => {
              const py = evalF(ep);
              if (py < yMin - 1 || py > yMax + 1) return null;
              return (
                <circle
                  key={`ep-${ep}`}
                  cx={toSvgX(ep)}
                  cy={toSvgY(py)}
                  r={4}
                  fill="#0ea5e9"
                  stroke="#fff"
                  strokeWidth={1.5}
                />
              );
            })}

          <text x={W - 22} y={toSvgY(0) - 5} fontSize="10" fill="#475569" fontWeight="700">
            x
          </text>
          <text x={toSvgX(0) + 5} y={20} fontSize="10" fill="#475569" fontWeight="700">
            y
          </text>
        </svg>
      </div>

      {/* 解析結果摘要 */}
      <div className="rounded-lg bg-white border border-indigo-200 p-3 text-xs sm:text-sm space-y-1.5 text-slate-700">
        <div className="font-bold text-indigo-900">
          <MathText text={vertexDesc} />
        </div>
        <div>
          判別式診斷：<MathText text={statusText} />
        </div>
        {isBounded && maxCandidate && minCandidate ? (
          <div className="pt-1 border-t border-slate-100 text-xs sm:text-sm text-emerald-900 bg-emerald-50/70 rounded p-2">
            <div>
              <strong>區間檢核（{preset.label}）：</strong>
              對稱軸 <MathText text={`$x=${h}$`} />{' '}
              {vertexInInterval ? '落在區間內 ✅（要比頂點＋兩端點）' : '不在區間內 ❌（只比左右兩端點）'}
            </div>
            <div className="mt-0.5">
              最大值 = <strong>{formatNum(maxCandidate.y)}</strong>（在 {maxCandidate.role}{' '}
              <MathText text={`$x=${maxCandidate.x}$`} />），最小值 ={' '}
              <strong>{formatNum(minCandidate.y)}</strong>（在 {minCandidate.role}{' '}
              <MathText text={`$x=${minCandidate.x}$`} />）
            </div>
          </div>
        ) : (
          <div className="pt-1 border-t border-slate-100 text-xs text-slate-600">
            全實數域無範圍限制時：
            {a > 0 ? `在頂點 x=${h} 有最小值 ${k}，沒有最大值。` : `在頂點 x=${h} 有最大值 ${k}，沒有最小值。`}
          </div>
        )}
      </div>
    </div>
  );
};
