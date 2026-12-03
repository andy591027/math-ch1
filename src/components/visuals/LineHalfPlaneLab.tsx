import React, { useState } from 'react';
import { MathText } from '../math/MathText';

type LineLabMode = 'distance' | 'halfplane';

interface HalfPlanePreset {
  id: string;
  label: string;
  a: number;
  b: number;
  c: number; // ax + by + c >= 0 / < 0 / <= 0
  op: '>=' | '<=' | '>' | '<';
  testPt: [number, number];
  note: string;
}

const HALFPLANE_PRESETS: HalfPlanePreset[] = [
  {
    id: 'hp-solid',
    label: '3x - 2y + 6 ≥ 0（實線＋代原點）',
    a: 3,
    b: -2,
    c: 6,
    op: '>=',
    testPt: [0, 0],
    note: '含等號「≥」畫實線；未過原點直接代入 (0, 0) 得 6 ≥ 0 成立 → 取包含原點的右下方半平面！',
  },
  {
    id: 'hp-dashed',
    label: 'x + 2y - 4 > 0（虛線＋不含原點）',
    a: 1,
    b: 2,
    c: -4,
    op: '>',
    testPt: [0, 0],
    note: '不含等號「>」畫虛線；代入 (0, 0) 得 -4 > 0 不成立 → 取不包含原點的右上方半平面！',
  },
  {
    id: 'hp-origin',
    label: 'x - 3y > 0（過原點改代 (1,0)）',
    a: 1,
    b: -3,
    c: 0,
    op: '>',
    testPt: [1, 0],
    note: '界線通過原點 (0, 0)，千萬不能代 (0, 0)！改代 (1, 0) 得 1 - 0 = 1 > 0 成立 → 取含 (1, 0) 的右下方半平面！',
  },
];

export const LineHalfPlaneLab: React.FC = () => {
  const [mode, setMode] = useState<LineLabMode>('distance');

  // 模式 A：3x - 4y + c = 0 與點 P(px, py)
  const [cVal, setCVal] = useState<number>(11);
  const [px, setPx] = useState<number>(1);
  const [py, setPy] = useState<number>(1);

  // 模式 B：半平面預設
  const [hpIdx, setHpIdx] = useState<number>(0);
  const hp = HALFPLANE_PRESETS[hpIdx];

  const W = 400;
  const H = 225;
  const xMin = -5;
  const xMax = 6;
  const yMin = -4;
  const yMax = 5;
  const toSvgX = (x: number) => 24 + ((x - xMin) / (xMax - xMin)) * (W - 44);
  const toSvgY = (y: number) => H - 20 - ((y - yMin) / (yMax - yMin)) * (H - 38);

  // 模式 A：L: 3x - 4y + cVal = 0 => y = (3x + cVal) / 4
  const aA = 3;
  const bA = -4;
  const valA = aA * px + bA * py + cVal;
  const distA = Math.abs(valA) / 5;
  const footX = px - (aA * valA) / 25;
  const footY = py - (bA * valA) / 25;

  // 模式 B：畫界線與半平面多邊形裁剪（簡單四個角檢驗）
  const evalHp = (x: number, y: number) => hp.a * x + hp.b * y + hp.c;
  const isOk = (v: number) => {
    if (hp.op === '>=') return v >= 0;
    if (hp.op === '<=') return v <= 0;
    if (hp.op === '>') return v > 0;
    return v < 0;
  };
  const testVal = evalHp(hp.testPt[0], hp.testPt[1]);
  const testPassed = isOk(testVal);
  const isDashed = hp.op === '>' || hp.op === '<';

  // 計算多邊形交集（Sutherland-Hodgman 裁剪矩形 [xMin,xMax] x [yMin,yMax]）
  const clippedPolygon = (() => {
    const corners: [number, number][] = [
      [xMin, yMin],
      [xMax, yMin],
      [xMax, yMax],
      [xMin, yMax],
    ];
    const inside = (pt: [number, number]) => {
      const v = evalHp(pt[0], pt[1]);
      return hp.op === '>=' || hp.op === '>' ? v >= 0 : v <= 0;
    };
    const out: [number, number][] = [];
    for (let i = 0; i < corners.length; i++) {
      const cur = corners[i];
      const next = corners[(i + 1) % corners.length];
      const curIn = inside(cur);
      const nextIn = inside(next);
      if (curIn) out.push(cur);
      if (curIn !== nextIn) {
        const v1 = evalHp(cur[0], cur[1]);
        const v2 = evalHp(next[0], next[1]);
        const t = v1 / (v1 - v2);
        out.push([cur[0] + t * (next[0] - cur[0]), cur[1] + t * (next[1] - cur[1])]);
      }
    }
    return out.map((pt) => `${toSvgX(pt[0]).toFixed(1)},${toSvgY(pt[1]).toFixed(1)}`).join(' ');
  })();

  const hpLineEndpoints = (): [[number, number], [number, number]] => {
    const yAtMin = (-hp.a * xMin - hp.c) / hp.b;
    const yAtMax = (-hp.a * xMax - hp.c) / hp.b;
    return [
      [xMin, yAtMin],
      [xMax, yAtMax],
    ];
  };
  const [hpStart, hpEnd] = hpLineEndpoints();

  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            直線垂直垂足、點到線距離 ＆ 半平面實驗室
          </h4>
        </div>
        <div className="flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode('distance')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'distance' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            垂足與點到線距離
          </button>
          <button
            type="button"
            onClick={() => setMode('halfplane')}
            className={`px-2.5 py-1 rounded-md transition ${
              mode === 'halfplane' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            二元一次不等式半平面
          </button>
        </div>
      </div>

      {mode === 'distance' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-white rounded-lg border border-slate-200 p-3 text-xs">
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>
                  <MathText text="點 $P$ 的 $x_0$" />
                </span>
                <span className="text-emerald-700">{px}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={4}
                step={1}
                value={px}
                onChange={(e) => setPx(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>
                  <MathText text="點 $P$ 的 $y_0$" />
                </span>
                <span className="text-emerald-700">{py}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={4}
                step={1}
                value={py}
                onChange={(e) => setPy(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>
                  <MathText text="常數項 $c$" />
                </span>
                <span className="text-emerald-700">{cVal}</span>
              </div>
              <input
                type="range"
                min={-9}
                max={11}
                step={5}
                value={cVal}
                onChange={(e) => setCVal(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </label>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-2 overflow-hidden">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[460px] mx-auto block">
              {[-4, -2, 0, 2, 4].map((gx) => (
                <line
                  key={`lx-${gx}`}
                  x1={toSvgX(gx)}
                  y1={10}
                  x2={toSvgX(gx)}
                  y2={H - 16}
                  stroke={gx === 0 ? '#64748b' : '#f1f5f9'}
                  strokeWidth={gx === 0 ? 1.4 : 1}
                />
              ))}
              {[-3, -1, 0, 1, 3].map((gy) => (
                <line
                  key={`ly-${gy}`}
                  x1={18}
                  y1={toSvgY(gy)}
                  x2={W - 14}
                  y2={toSvgY(gy)}
                  stroke={gy === 0 ? '#64748b' : '#f1f5f9'}
                  strokeWidth={gy === 0 ? 1.4 : 1}
                />
              ))}

              {/* 直線 L: 3x - 4y + cVal = 0 */}
              <line
                x1={toSvgX(xMin)}
                y1={toSvgY((3 * xMin + cVal) / 4)}
                x2={toSvgX(xMax)}
                y2={toSvgY((3 * xMax + cVal) / 4)}
                stroke="#0f766e"
                strokeWidth={2.8}
              />

              {/* 垂線段 PH */}
              <line
                x1={toSvgX(px)}
                y1={toSvgY(py)}
                x2={toSvgX(footX)}
                y2={toSvgY(footY)}
                stroke="#ef4444"
                strokeWidth={2}
                strokeDasharray="4 3"
              />

              <circle cx={toSvgX(footX)} cy={toSvgY(footY)} r={4} fill="#0f766e" />
              <circle cx={toSvgX(px)} cy={toSvgY(py)} r={5} fill="#ef4444" stroke="#fff" strokeWidth={1.5} />
              <text x={toSvgX(px) + 7} y={toSvgY(py) - 6} fontSize="10.5" fontWeight="700" fill="#dc2626">
                P({px},{py})
              </text>
              <text x={toSvgX(footX) + 6} y={toSvgY(footY) + 12} fontSize="10" fontWeight="700" fill="#0f766e">
                垂足H({footX.toFixed(1)},{footY.toFixed(1)})
              </text>
            </svg>
          </div>

          <div className="rounded-lg bg-white border border-emerald-200 p-3 text-xs sm:text-sm space-y-1 text-slate-700">
            <div className="font-bold text-emerald-900">
              <MathText
                text={`直線 $L: 3x - 4y ${cVal >= 0 ? `+ ${cVal}` : `- ${Math.abs(cVal)}`} = 0$（斜率 $m = \\frac{3}{4}$，垂線斜率 $m_{\\perp} = -\\frac{4}{3}$）`}
              />
            </div>
            <div>
              <MathText
                text={`距離 $d(P, L) = \\frac{|3(${px}) - 4(${py}) ${cVal >= 0 ? `+ ${cVal}` : `- ${Math.abs(cVal)}`}|}{\\sqrt{3^2 + (-4)^2}} = \\frac{${Math.abs(valA)}}{5} = ${distA.toFixed(2).replace(/\\.00$/, '')}$`}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {HALFPLANE_PRESETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setHpIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                  hpIdx === idx
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-2 overflow-hidden">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[460px] mx-auto block">
              {/* 半平面著色區 */}
              {clippedPolygon && (
                <polygon points={clippedPolygon} fill="#10b981" fillOpacity={0.22} />
              )}

              {/* 坐標軸 */}
              <line x1={18} y1={toSvgY(0)} x2={W - 14} y2={toSvgY(0)} stroke="#64748b" strokeWidth={1.3} />
              <line x1={toSvgX(0)} y1={10} x2={toSvgX(0)} y2={H - 16} stroke="#64748b" strokeWidth={1.3} />

              {/* 界線（實線 or 虛線） */}
              <line
                x1={toSvgX(hpStart[0])}
                y1={toSvgY(hpStart[1])}
                x2={toSvgX(hpEnd[0])}
                y2={toSvgY(hpEnd[1])}
                stroke="#047857"
                strokeWidth={3}
                strokeDasharray={isDashed ? '6 4' : undefined}
              />

              {/* 檢驗點 */}
              <circle
                cx={toSvgX(hp.testPt[0])}
                cy={toSvgY(hp.testPt[1])}
                r={5.5}
                fill={testPassed ? '#059669' : '#e11d48'}
                stroke="#fff"
                strokeWidth={1.5}
              />
              <text
                x={toSvgX(hp.testPt[0]) + 8}
                y={toSvgY(hp.testPt[1]) - 6}
                fontSize="10.5"
                fontWeight="700"
                fill={testPassed ? '#065f46' : '#9f1239'}
              >
                檢驗點({hp.testPt[0]},{hp.testPt[1]}) {testPassed ? '✓' : '✗'}
              </text>
            </svg>
          </div>

          <div className="rounded-lg bg-white border border-emerald-200 p-3 text-xs sm:text-sm space-y-1 text-slate-700">
            <div className="font-bold text-emerald-900">
              邊界線樣式：{isDashed ? '虛線（不含等號，不包含邊界）' : '實線（含等號，包含邊界）'}
            </div>
            <div>{hp.note}</div>
          </div>
        </div>
      )}
    </div>
  );
};
