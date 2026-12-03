import React from 'react';

interface ProblemDiagramProps {
  type: 'grill' | 'zoo' | 'paper' | 'golden-ratio';
}

export const ProblemDiagram: React.FC<ProblemDiagramProps> = ({ type }) => {
  if (type === 'grill') {
    return (
      <div className="my-3 rounded-lg border border-slate-200 bg-slate-50 p-3 flex flex-col items-center">
        <svg viewBox="0 0 320 180" className="w-full max-w-xs h-auto">
          <circle cx="160" cy="90" r="72" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
          {/* 10 等分直徑 AB */}
          <line x1="88" y1="90" x2="232" y2="90" stroke="#1E293B" strokeWidth="2" />
          {/* 等距垂直支架 */}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((idx) => {
            const dx = idx * 14.4;
            const x = 160 + dx;
            const halfH = Math.sqrt(72 * 72 - dx * dx);
            const isTarget = idx === 3;
            return (
              <line
                key={idx}
                x1={x}
                y1={90 - halfH}
                x2={x}
                y2={90 + halfH}
                stroke={isTarget ? '#DC2626' : '#CBD5E1'}
                strokeWidth={isTarget ? 2.5 : 1.2}
              />
            );
          })}
          {/* 半徑 OC */}
          <line x1="160" y1="90" x2={160 + 43.2} y2={90 - 57.6} stroke="#2563EB" strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="160" cy="90" r="3" fill="#1E293B" />
          <text x="150" y="104" fontSize="11" fill="#1E293B" fontWeight="bold">O</text>
          <text x="74" y="94" fontSize="11" fill="#1E293B" fontWeight="bold">A</text>
          <text x="236" y="94" fontSize="11" fill="#1E293B" fontWeight="bold">B</text>
          <text x={160 + 46} y={90 - 60} fontSize="11" fill="#DC2626" fontWeight="bold">C</text>
          <text x={160 + 45} y="104" fontSize="11" fill="#DC2626" fontWeight="bold">D</text>
          <text x="176" y="68" fontSize="10" fill="#2563EB" fontWeight="bold">R=20</text>
        </svg>
        <span className="text-xs text-slate-500 mt-1">烤肉盤俯視幾何示意：直徑 40 cm 十等分，OD = 3 格 = 12 cm</span>
      </div>
    );
  }

  if (type === 'zoo') {
    return (
      <div className="my-3 rounded-lg border border-slate-200 bg-slate-50 p-3 flex flex-col items-center">
        <svg viewBox="0 0 320 170" className="w-full max-w-xs h-auto">
          {/* 外框虛線：鐵欄杆 */}
          <rect
            x="45"
            y="25"
            width="230"
            height="115"
            fill="#ECFDF5"
            stroke="#059669"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          {/* 內部實線石牆：1 橫 + 2 直 */}
          <line x1="45" y1="82.5" x2="275" y2="82.5" stroke="#1E293B" strokeWidth="3" />
          <line x1="121.6" y1="25" x2="121.6" y2="140" stroke="#1E293B" strokeWidth="3" />
          <line x1="198.3" y1="25" x2="198.3" y2="140" stroke="#1E293B" strokeWidth="3" />

          <text x="160" y="18" textAnchor="middle" fontSize="12" fill="#1E293B" fontWeight="bold">
            長 x 公尺（1 條橫石牆）
          </text>
          <text x="20" y="85" textAnchor="middle" fontSize="12" fill="#1E293B" fontWeight="bold" transform="rotate(-90 20 85)">
            寬 y 公尺（2 條直石牆）
          </text>
          <text x="160" y="158" textAnchor="middle" fontSize="11" fill="#059669" fontWeight="bold">
            虛線＝充足的鐵欄杆 ｜ 實線＝石牆總長 x + 2y = 1200
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'paper') {
    return (
      <div className="my-3 rounded-lg border border-slate-200 bg-slate-50 p-3 flex flex-col items-center">
        <svg viewBox="0 0 320 150" className="w-full max-w-xs h-auto">
          <rect x="25" y="20" width="120" height="85" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <line x1="85" y1="20" x2="85" y2="105" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="85" y="122" textAnchor="middle" fontSize="11" fill="#1E293B">原紙張 L × W（沿長邊對折）</text>

          <text x="168" y="68" fontSize="18" fill="#475569" fontWeight="bold">→</text>

          <rect x="205" y="20" width="60" height="85" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="235" y="65" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontWeight="bold">新長 W</text>
          <text x="235" y="122" textAnchor="middle" fontSize="11" fill="#1E293B">新寬 L/2</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="my-3 rounded-lg border border-slate-200 bg-slate-50 p-3 flex flex-col items-center">
      <svg viewBox="0 0 320 110" className="w-full max-w-xs h-auto">
        <line x1="40" y1="50" x2="280" y2="50" stroke="#334155" strokeWidth="3" />
        <circle cx="40" cy="50" r="5" fill="#2563EB" />
        <circle cx="132" cy="50" r="5" fill="#D97706" />
        <circle cx="280" cy="50" r="5" fill="#059669" />
        <text x="40" y="34" textAnchor="middle" fontSize="11" fill="#2563EB" fontWeight="bold">A (頭頂)</text>
        <text x="132" y="34" textAnchor="middle" fontSize="11" fill="#B45309" fontWeight="bold">B (肚臍)</text>
        <text x="280" y="34" textAnchor="middle" fontSize="11" fill="#059669" fontWeight="bold">C (腳底)</text>
        <text x="86" y="75" textAnchor="middle" fontSize="11" fill="#475569">AB = 1</text>
        <text x="206" y="75" textAnchor="middle" fontSize="11" fill="#475569">BC = φ</text>
        <text x="160" y="96" textAnchor="middle" fontSize="11" fill="#1E293B" fontWeight="bold">AC = 1 + φ，滿足 (1+φ)/φ = φ</text>
      </svg>
    </div>
  );
};
